param(
  [string]$Server = 'root@124.220.100.56',
  [switch]$DryRun
)

$ErrorActionPreference = 'Stop'
Set-Location (Split-Path -Parent $MyInvocation.MyCommand.Path)

Write-Host '[1/6] 构建前端 ...'
npm run build
if ($LASTEXITCODE -ne 0) { throw '前端构建失败，已停止' }

Write-Host '[2/6] 准备部署包 ...'
$deployDir = Join-Path $PWD '.deploy'
$stage = Join-Path $deployDir 'stage'
if (Test-Path $deployDir) { Remove-Item -Recurse -Force $deployDir }
New-Item -ItemType Directory -Force $stage | Out-Null
Copy-Item -Recurse 'frontend\dist' (Join-Path $stage 'dist')
Copy-Item -Recurse 'backend\src' (Join-Path $stage 'src')
Copy-Item -Recurse 'backend\db' (Join-Path $stage 'db')
Copy-Item -Recurse 'backend\scripts' (Join-Path $stage 'scripts')
Copy-Item 'backend\package.json' (Join-Path $stage 'package.json')
$wecom = node -e "const fs=require('fs');const l=fs.readFileSync('backend/.env','utf8').split(/\r?\n/).find(x=>x.startsWith('WECOM_WEBHOOK_URL='));process.stdout.write(l||'')"
if (-not $wecom) { throw 'backend/.env 里没有 WECOM_WEBHOOK_URL，先加上再发布' }
[IO.File]::WriteAllText((Join-Path $stage 'wecom.env'), $wecom + "`n", (New-Object Text.UTF8Encoding($false)))
$tar = Join-Path $env:SystemRoot 'System32\tar.exe'
if (-not (Test-Path $tar)) { $tar = 'tar.exe' }
& $tar -czf (Join-Path $deployDir 'deploy.tar.gz') -C $stage '.'
if ($LASTEXITCODE -ne 0) { throw '打包失败' }
Write-Host ('  部署包: ' + [math]::Round((Get-Item (Join-Path $deployDir 'deploy.tar.gz')).Length / 1MB, 1) + ' MB')

if ($DryRun) {
  Write-Host '[DryRun] 已完成构建与打包，未上传'
  return
}

Write-Host '[3/6] 上传部署包（需要输入服务器密码）...'
scp (Join-Path $deployDir 'deploy.tar.gz') "${Server}:/tmp/deploy.tar.gz"
if ($LASTEXITCODE -ne 0) { throw '上传失败，已停止（线上未变动）' }

Write-Host '[4/6] 服务器上切换版本、安装依赖并重启 ...'
$remote = @'
set -e
rm -rf /tmp/zhiqi-deploy && mkdir -p /tmp/zhiqi-deploy
tar -xzf /tmp/deploy.tar.gz -C /tmp/zhiqi-deploy
cd /opt/zhiqi-site/frontend
rm -rf dist.new dist.old
mv /tmp/zhiqi-deploy/dist dist.new
mv dist dist.old
mv dist.new dist
rm -rf dist.old
rm -rf /opt/zhiqi-site/backend/src /opt/zhiqi-site/backend/db /opt/zhiqi-site/backend/scripts
mv /tmp/zhiqi-deploy/src /opt/zhiqi-site/backend/src
mv /tmp/zhiqi-deploy/db /opt/zhiqi-site/backend/db
mv /tmp/zhiqi-deploy/scripts /opt/zhiqi-site/backend/scripts
cp /tmp/zhiqi-deploy/package.json /opt/zhiqi-site/backend/package.json
if grep -q '^WECOM_WEBHOOK_URL=' /opt/zhiqi-site/backend/.env; then
  echo 'env: WECOM_WEBHOOK_URL 已存在，未改动'
else
  cat /tmp/zhiqi-deploy/wecom.env >> /opt/zhiqi-site/backend/.env
  echo 'env: 已追加 WECOM_WEBHOOK_URL'
fi
rm -rf /tmp/zhiqi-deploy /tmp/deploy.tar.gz
cd /opt/zhiqi-site/backend
npm install --omit=dev
systemctl restart zhiqi-site
sleep 1
systemctl is-active zhiqi-site
echo '---- 最近日志 ----'
journalctl -u zhiqi-site -n 6 || true
'@
$remote = $remote -replace "`r", ''
$remote | ssh $Server 'bash -s'
if ($LASTEXITCODE -ne 0) { throw '服务器部署步骤失败，请查看上面的输出' }

Write-Host '[5/6] 验证线上 ...'
Start-Sleep -Seconds 1
$health = curl.exe -s -o NUL -w '%{http_code}' 'http://124.220.100.56:8080/api/health'
Write-Host "  /api/health -> $health"
$avif = curl.exe -sI -H 'Accept: image/avif' 'http://124.220.100.56:8080/images/production/detect/rust-bleed.webp' | Select-String 'Content-Type'
Write-Host "  AVIF -> $avif"

Write-Host '[6/6] 清理本地临时文件 ...'
Remove-Item -Recurse -Force $deployDir
Write-Host '完成：打开 http://124.220.100.56:8080/ 看效果，并在网站上提交一条测试留言，企业微信群应收到通知'
