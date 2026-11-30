export const company = {
  name: '杭州知其云信息技术有限公司',
  enName: 'Hangzhou Zhiqi Cloud Information Technology Co., Ltd.',
  address: '浙江省杭州市 · 浙江民营企业发展大厦 B 座 1416',
  phone: '18557286180',
  email: 'zhiqiyun.yu@gmail.com',
}

export const nav = [
  { label: '首页', to: '/' },
  {
    label: '产品与方案',
    to: '/solutions',
    children: [
      { label: '智能视觉与安防巡检', to: '/solutions/vision' },
      { label: '移动机器人与载体集成', to: '/solutions/robot' },
      { label: '企业级 AI 与智能体', to: '/solutions/agent' },
      { label: '全栈软件与系统工程', to: '/solutions/software' },
    ],
  },
  {
    label: '场景示例',
    to: '/cases',
    children: [
      { label: '变电站无人巡检', to: '/cases#case-1' },
      { label: '产线外观缺陷质检', to: '/cases#case-2' },
      { label: '化工园区安全合规监测', to: '/cases#case-3' },
      { label: '站台与隧道区间巡检', to: '/cases#case-4' },
      { label: '园区周界智能值守', to: '/cases#case-5' },
      { label: '机房环境与设备巡检', to: '/cases#case-6' },
    ],
  },
  {
    label: '关于我们',
    to: '/about',
    children: [
      { label: '公司简介', to: '/about' },
      { label: '合作流程', to: '/about#process' },
    ],
  },
  { label: '联系我们', to: '/contact' },
]

// 示例图均为 Unsplash/Pexels 免费商用图，且不含人物（photo-1557597774 / -1555255707 / -1558494949 / -1581094794329 / -1473341304170 / -1516937941344 / -1567789884554 / -1474487548417 / -1509390144018 / -1537462715879；产品与方案另用 Pexels 96612、photo-1531746790731 / -1591405351990 / -1487058792275，不与其它卡片重复；新增场景图 Pexels 302428 / 430208 / 325229）
export const businesses = [
  {
    id: 'vision',
    index: '01',
    icon: 'vision',
    code: 'VISION',
    short: '视觉巡检',
    en: 'Intelligent Vision & Security Inspection',
    title: '智能视觉与安防巡检',
    summary: '把算法放到现场，让摄像头和机器人替人看、替人判断',
    image: '/images/biz-vision.webp',
    imageAlt: '安防摄像头实景',
    cover: '/images/card-vision.webp',
    items: ['工业缺陷质检', '合规监测', '边缘算法部署'],
    capabilities: [
      {
        title: '工业缺陷质检',
        desc: '在产线上加装工业相机和光源，零件有没有划伤、漏装、错装，系统自动判断并给出结果；良品放行，不良品报警或分拣，不需要人一直盯着看',
        points: [
          '按产品材质和生产节拍选相机、光源，现场调到稳定识别',
          '出现新缺陷补几张样本就能加进模型，不用推翻重做',
        ],
      },
      {
        title: '合规监测',
        desc: '在车间、仓库和园区关键位置，自动识别没戴安全帽、没穿反光衣、越界闯入、吸烟动火等情况；发现问题立即弹窗并保存截图，谁、在哪、什么时间一目了然',
        points: ['按区域设置不同规则，白天夜间都能用', '告警带截图和视频片段，方便回查和追责'],
      },
      {
        title: '边缘算法部署',
        desc: '把训练好的识别算法装进现场的小盒子或智能相机里，不依赖公网；网络差、断网时照常检测和报警，恢复后再把结果同步到平台',
        points: ['现场本地运算，画面不需要上传云端', '盒子、相机、工控机多种形态，按现场条件选'],
      },
    ],
    description:
      '面向产线与园区，提供从成像方案、模型训练到边缘部署的完整视觉能力：缺陷检出、行为与合规识别、设备状态监测，都可以在本地算力上闭环运行',
  },
  {
    id: 'robot',
    index: '02',
    icon: 'robot',
    code: 'ROBOTICS',
    short: '机器人',
    en: 'Mobile Robotics & Carrier Integration',
    title: '移动机器人与载体集成',
    summary: '让巡检机器人真正走进现场，而不是停在演示视频里',
    image: '/images/biz-robot.webp',
    imageAlt: '机器人本体与末端执行器',
    cover: '/images/card-robot.webp',
    items: ['巡检机器人开发', '低速无人控制系统', '载体与载荷集成'],
    capabilities: [
      {
        title: '巡检机器人开发',
        desc: '按你的巡检路线和点位定制机器人：走哪条路、停在哪个位置、看哪些仪表，都在现场调好；代替人进入高温、有毒、夜间等不适合长时间待的区域',
        points: ['室内外路面、坡道、窄通道都可适配', '按需加装升降杆、云台和补光，拍到清晰画面'],
      },
      {
        title: '低速无人控制系统',
        desc: '负责机器人怎么认路、怎么避让人和障碍、多台机器人怎么分工；可以和电梯、门禁、充电桩联动，让巡检真正跑成一条闭环路线',
        points: ['支持多机调度，任务冲突自动排队', '异常自动回充、自动上报，不需要人守在现场'],
      },
      {
        title: '载体与载荷集成',
        desc: '把云台相机、热成像、气体检测等设备装到机器人上，统一供电、走线和数据回传，一个平台就能看到所有传感器采集到的内容',
        points: ['载荷按场景选配，后期可加装', '采集数据统一格式，方便接入你的平台'],
      },
    ],
    description:
      '从底盘选型、导航与避障，到云台、传感与任务调度，我们把机器人本体和业务系统接起来，形成可连续运行的巡检与作业能力',
  },
  {
    id: 'agent',
    index: '03',
    icon: 'ai',
    code: 'AI AGENT',
    short: '企业 AI',
    en: 'Enterprise AI & Intelligent Agents',
    title: '企业级 AI 与智能体',
    summary: '把大模型能力收进企业内网，变成能落地的流程工具',
    image: '/images/biz-agent.webp',
    imageAlt: 'GPU 算力设备',
    cover: '/images/card-agent.webp',
    items: ['行业 Agent 研发', '私有模型部署', '流程自动化'],
    capabilities: [
      {
        title: '行业 Agent 研发',
        desc: '围绕你每天真正在做的流程来设计，比如查资料、派工单、写报告、做核对；系统先给出草稿或建议，关键一步仍由人来确认',
        points: ['先挑一个高频流程做试点，跑顺了再扩', '答案能追溯到原始资料，减少瞎编'],
      },
      {
        title: '私有模型部署',
        desc: '模型和资料都放在公司自己的服务器或内网里，不往外传；不同岗位看到的内容不同，谁在什么时候用了什么，都有记录可查',
        points: ['内网部署，敏感资料不出公司', '按部门分权限，操作留痕可审计'],
      },
      {
        title: '流程自动化',
        desc: '把重复、规则明确的步骤交给系统自动完成，比如录单、对账、催办、生成报表；遇到拿不准的情况自动转给人工，不会卡住流程',
        points: ['和你现有的 ERP、OA、工单系统对接', '失败自动回退人工，并记录原因'],
      },
    ],
    description:
      '围绕具体业务流程设计智能体：知识检索、工单处理、报告生成与人工复核，模型与数据部署在客户侧，权限与审计可控',
  },
  {
    id: 'software',
    index: '04',
    icon: 'code',
    code: 'SOFTWARE',
    short: '全栈开发',
    en: 'Full-stack Software & Systems Engineering',
    title: '全栈软件与系统工程',
    summary: '把算法、硬件和业务串成一个能交付、能维护的系统',
    image: '/images/biz-software.webp',
    imageAlt: '代码与开发环境',
    cover: '/images/card-software.webp',
    items: ['跨平台 / 小程序开发', '电商跨境', '系统集成'],
    capabilities: [
      {
        title: '跨平台 / 小程序开发',
        desc: '官网、后台、手机 App、小程序用一套后端和一套设计来做，内容改一次多端同步；不用为每个端各维护一套系统，后续升级更省事',
        points: ['一套接口同时服务网页、App 和小程序', '统一设计规范，多端体验一致'],
      },
      {
        title: '电商跨境',
        desc: '从商品、订单、库存在线管理，到多语言、多币种和支付渠道对接，按跨境业务的实际流程搭建，后台操作尽量少填表、少跳页',
        points: ['支持多语言、多币种与常见支付方式', '订单、库存、物流状态集中查看'],
      },
      {
        title: '系统集成',
        desc: '把现场的设备、算法、业务软件连成一条线：数据从哪来、经过谁、最后落到哪，都打通并做好异常处理，避免各系统各说各话',
        points: ['对接摄像头、机器人、PLC 与业务系统', '有异常自动重试并记录，方便排查'],
      },
    ],
    description:
      '提供 Web、移动端、小程序与中后台的完整开发，负责接口对接、数据打通与现场部署，保证系统在真实环境里稳定运行',
  },
]

export const industries = [
  { name: '电力能源', desc: '变电站、配电房与线路的无人巡检', image: '/images/scene-power.webp', caseId: 'case-1' },
  { name: '石油化工', desc: '高危区域行为合规与风险预警', image: '/images/scene-chemical.webp', caseId: 'case-3' },
  { name: '智能制造', desc: '产线外观缺陷质检与设备状态监测', image: '/images/scene-manufacturing.webp', caseId: 'case-2' },
  { name: '轨道交通', desc: '站台、隧道与车辆段巡检', image: '/images/scene-rail.webp', caseId: 'case-4' },
  { name: '园区安防', desc: '周界、通道与重点区域的智能值守', image: '/images/card-vision.webp', caseId: 'case-5' },
  { name: '数据中心', desc: '机房环境与设备运行状态巡检', image: '/images/card-agent.webp', caseId: 'case-6' },
]

export const capabilities = [
  {
    title: '算法到现场',
    desc: '模型在边缘设备上运行，弱网、断网也能完成检测与告警',
  },
  {
    title: '软硬一体',
    desc: '机器人、视觉算法与业务平台一体交付，减少多方对接',
  },
  {
    title: '私有化部署',
    desc: '模型、数据与日志留在客户内网，满足合规与安全要求',
  },
  {
    title: '工程化交付',
    desc: '从需求梳理、PoC 试点到现场部署与运维迭代，全程跟进',
  },
]

export const cases = [
  {
    id: 'case-1',
    tag: '电力能源',
    title: '变电站无人巡检',
    scene: '夜间与恶劣天气下人工巡检强度高，数据回传不及时',
    approach: '巡检机器人配合边缘视觉，按路线采集表计读数、油位油温、红外测温与设备外观，识别刀闸位置、渗漏、锈蚀、异物等异常，即时告警',
    value: '减少重复人工到场，巡检记录可追溯、可统计',
    description:
      '夜间与恶劣天气下，人工巡检要逐台核对表计、温度与外观，强度高且记录分散。我们用巡检机器人承担固定路线采集：表计读数、油位与油温、套管与接头红外测温、设备外观（渗漏、锈蚀、异物、绝缘子破损），边缘侧先判断，异常再回传值班室',
    breakdown: [
      {
        label: '现场问题',
        text: '站区设备分散、路线长，夜间和雨雪天气下人工巡检强度大。表计读数、油位油温、外观缺陷都靠人逐台核对，纸质记录分散，跨班次难以对比，也很难看出设备状态的变化趋势',
        points: [
          '一次全面巡检耗时长，夜间与恶劣天气容易漏检',
          '读数与缺陷描述靠手写，判定标准不统一',
          '历史记录分散，趋势判断依赖老师傅经验',
        ],
      },
      {
        label: '我们的做法',
        text: '巡检机器人按固定路线采集可见光与红外图像，边缘侧先完成表计识别、状态判断和外观缺陷检测，只把读数、异常图片和告警回传值班室，需要复核时再调原图',
        points: [
          '表计：定位表盘，读取指针或数字，超阈值即告警',
          '测温：套管、接头、触头的热点与温差判读',
          '外观：绝缘子破损、裂纹、锈蚀、渗漏油、异物',
          '每个巡检点带时间与位置，自动生成记录',
        ],
      },
      {
        label: '带来的变化',
        text: '固定路线交给机器人，人从重复抄录里抽出来处理异常。每次巡检都有图、有读数、有时间，可以按设备查历史，也能按缺陷类型统计，交接班和检修计划都有依据',
        points: [
          '巡检频次提高，夜间和恶劣天气不断档',
          '异常从“事后发现”变成“当场告警”',
          '记录可追溯，复核与交接班更省事',
          '缺陷按类别沉淀，支撑检修计划',
        ],
      },
    ],
    lines: ['vision', 'robot'],
    image: '/images/scene-substation.webp',
    hero: '/images/substation/01.webp',
    galleryTitle: '站区与设备细节',
    gallery: [
      { src: '/images/substation/01.webp', label: '站区全景' },
      { src: '/images/substation/02.webp', label: '变压器与构架' },
      { src: '/images/substation/03.webp', label: '主变特写' },
      { src: '/images/substation/04.webp', label: '门架与输电塔' },
      { src: '/images/substation/05.webp', label: '全景航拍' },
    ],
    detections: [
      {
        key: 'meter',
        title: '表计与状态',
        desc: '先按柜体定位表计与指示器件，再读取指针读数、开关位置和指示灯状态，替代人工逐柜抄录',
        items: [
          {
            src: '/images/substation/detect/meter-01-operation-cabinet-2.webp',
            label: '操作柜',
            caption: '蓝框为就地操作柜区域，核对柜体、柜门与铭牌',
          },
          {
            src: '/images/substation/detect/meter-02-meter-cabinet-2.webp',
            label: '表计柜',
            caption: '粉框标出表计柜，读取柜面表计与铭牌',
          },
          {
            src: '/images/substation/detect/meter-03-synchroscope-2.webp',
            label: '同步表与指示灯',
            caption: '绿框为各同步表盘，黄框为指示灯，读取指针与灯态',
          },
        ],
      },
      {
        key: 'defect',
        title: '外观缺陷',
        desc: '对绝缘子、金具和箱体做外观检查，识别破损、裂纹、锈蚀与异物，按类别回传告警',
        cols: 2,
        items: [
          {
            src: '/images/substation/detect/defect-01-insulator-break-2.webp',
            label: '绝缘子破损',
            caption: '青框标出绝缘子串，检查伞裙与金具是否破损',
          },
          {
            src: '/images/substation/detect/defect-02-rust-fittings-2.webp',
            label: '金具锈蚀',
            caption: '粉框标出锈蚀金具，核对锈蚀程度',
          },
          {
            src: '/images/substation/detect/defect-03-insulator-rust-2.webp',
            label: '绝缘子锈蚀',
            caption: '画面为绝缘子串与钢架，关注金具与连接处的锈蚀',
          },
          {
            src: '/images/substation/detect/defect-04-crack-2.webp',
            label: '裂纹',
            caption: '橙框为裂纹关注区域，适用于法兰、金具等金属件',
          },
        ],
      },
    ],
    imageAlt: '变电站设备巡检场景',
  },
  {
    id: 'case-2',
    tag: '智能制造',
    title: '产线外观缺陷质检',
    scene: '人工目检漏检率高，不同班次的判定标准不一致',
    approach: '定制成像方案与小样本训练，对缺陷分级判定，结果直接对接产线系统',
    value: '检测标准统一，质检数据可用于工艺改进',
    description:
      '高速节拍下，人眼很难长时间保持同一判定标准。我们按工件与缺陷类型定制成像，把判定结果直接交给产线系统，让不同班次用同一套标准',
    breakdown: [
      {
        label: '现场问题',
        text: '产线节拍快，人工目检要在几秒内判断划伤、压痕、锈蚀、漆面剥落和装配是否到位。不同班次、不同人对缺陷的容忍度不一样，漏检和误判都难避免，判定结果也大多停留在口头或纸质记录里',
        points: [
          '高速节拍下人眼容易疲劳，细小缺陷容易漏检',
          '缺陷分级没有统一标尺，班次之间判定不一致',
          '缺陷位置、图片与处理结果没有结构化记录',
          '不良品流到后道才被发现，返工成本高',
        ],
      },
      {
        label: '我们的做法',
        text: '按工件材质、颜色和缺陷类型定制相机与光源，先在现场把成像调到稳定，再用小样本训练缺陷模型。边缘设备实时判定并分级，结果直接写入产线系统，可疑件自动分流复核',
        points: [
          '成像先行：按反光、曲面和深孔位置选光源与角度',
          '小样本训练：新缺陷补几十张样本就能加入模型',
          '缺陷分级：划伤、压痕、锈蚀、漆面剥落、装配缺失分开判定',
          '结果对接：判定与图片写入产线系统，可按批次追溯',
          '可疑件分流：低置信度转人工复核，不直接放行',
        ],
      },
      {
        label: '带来的变化',
        text: '同一套模型在所有班次执行同一标准，判定结果带图片和时间，能按批次、工位和缺陷类型统计。工艺与来料的问题暴露得更早，返工和客诉随之下降',
        points: [
          '判定标准统一，减少班次差异与人为争议',
          '每件不良都有图和记录，方便追溯与复盘',
          '缺陷按类型统计，反推工艺与来料问题',
          '早期拦截替代后道返工，降低质量成本',
        ],
      },
    ],
    detections: [
      {
        key: 'surface',
        title: '表面与涂层',
        desc: '识别腐蚀、锈蚀流痕与漆面剥落，按位置和面积记录，判断是否需要除锈补漆',
        items: [
          {
            src: '/images/production/detect/corrosion-nut-2.webp',
            label: '腐蚀',
            caption: '粉线为腐蚀区域，蓝框标注螺母就位，用于核对紧固状态',
          },
          {
            src: '/images/production/detect/paint-peeling-2.webp',
            label: '漆面剥落',
            caption: '黄框为漆层剥落区域，小框标出铁锈，露出底材',
          },
          {
            src: '/images/production/detect/rust-bleed-2.webp',
            label: '锈蚀流痕',
            caption: '粉框为锈水从接缝向下流淌的范围',
          },
        ],
      },
      {
        key: 'structure',
        title: '结构与装配',
        desc: '检查裂缝走向、铆接与紧固状态，确认结构件完整、连接到位',
        cols: 2,
        items: [
          {
            src: '/images/production/detect/crack-2.webp',
            label: '裂缝',
            caption: '青框标出裂缝位置，记录起止与长度',
          },
          {
            src: '/images/production/detect/riveted-plate-2.webp',
            label: '铆接钢板',
            caption: '粉框为铆接钢板整体，用于核对铆钉数量与排布',
          },
        ],
      },
    ],
    lines: ['vision', 'software'],
    image: '/images/scene-line.webp',
    hero: '/images/case-hero-02.webp',
    imageAlt: '产线零部件外观质检场景',
  },
  {
    id: 'case-3',
    tag: '石油化工',
    title: '化工园区安全合规监测',
    scene: '高危区域人员行为与穿戴合规难以持续监管',
    approach: '固定点位与移动巡检组合，识别未戴安全帽、越界、明火烟雾等风险',
    value: '风险更早发现，减少人工巡查盲区',
    description:
      '高危区域的人员行为与穿戴状态需要持续看住。固定点位负责重点区域，移动巡检补盲区，风险按等级推给对应值班人',
    breakdown: [
      {
        label: '现场问题',
        text: '园区面积大，装置区、罐区和管廊分散，人工巡查只能按班次走固定路线，夜间和恶劣天气覆盖更少。穿戴是否规范、有没有越界、明火烟雾和油污渗漏，多靠巡查时碰见或事后回看，很难持续看住',
        points: [
          '区域大、点位多，人工巡查存在时间空档和盲区',
          '穿戴与行为违规靠现场提醒，证据留存不完整',
          '明火、烟雾和渗漏往往发现时已经扩大',
          '多套系统各自告警，值班人难判断优先级',
        ],
      },
      {
        label: '我们的做法',
        text: '固定点位相机覆盖重点装置、罐区和出入口，移动巡检补管廊与盲区。边缘侧同时跑人员穿戴、行为、越界、明火烟雾和油污渗漏检测，风险按等级推给对应值班人，原图与短视频一并留存',
        points: [
          '点位与路线：固定与移动组合，按装置分区布点',
          '人员：安全帽、反光服、安全带逐人核对，叠加打电话等行为',
          '区域：电子边界划分，越界与闯入即时告警',
          '环境：明火、烟雾、油污渗漏分级上报',
          '联动：告警带图、带位置、带时间，按等级推送',
        ],
      },
      {
        label: '带来的变化',
        text: '监管从定时巡查变成持续在线，违规与风险在发生时留下记录。值班人按等级处理，减少无效告警；安全部门能按区域、班次和风险类型统计，复盘和培训都有依据',
        points: [
          '重点区域全天候覆盖，夜间与恶劣天气不漏',
          '违规有图有记录，提醒和考核更客观',
          '风险分级推送，减少告警轰炸',
          '数据可统计，支撑演练与培训',
        ],
      },
    ],
    lines: ['vision', 'agent'],
    image: '/images/scene-chemical-case.webp',
    hero: '/uploads/chem/01.webp',
    galleryTitle: '装置区与现场细节',
    gallery: [
      { src: '/uploads/chem/01.webp', label: '园区全景' },
      { src: '/uploads/chem/02.webp', label: '装置区与火炬' },
      { src: '/uploads/chem/03.webp', label: '储罐区' },
      { src: '/uploads/chem/04.webp', label: '塔器与储罐' },
      { src: '/uploads/chem/05.webp', label: '管廊与高处作业' },
    ],
    detections: [
      {
        key: 'ppe',
        title: '人员穿戴与行为',
        desc: '逐人核对安全帽、反光服与安全带，同时识别打电话等违规行为，按区域和班次归档',
        items: [
          {
            src: '/images/chemical/detect/ppe-01-phone-2.webp',
            label: '穿戴核对',
            caption: '蓝框为人员，紫框为安全帽，粉框为安全服，另标出未穿安全服人员',
          },
          {
            src: '/images/chemical/detect/ppe-02-workers-2.webp',
            label: '安全帽与反光服',
            caption: '蓝框标注人员，粉框标注安全服，逐人核对穿戴',
          },
          {
            src: '/images/chemical/detect/ppe-03-height-work-2.webp',
            label: '高处作业巡检',
            caption: '蓝框标出架上人员，粉框标出安全服，逐人核对高处作业穿戴',
          },
        ],
      },
      {
        key: 'risk',
        title: '环境与设施',
        desc: '识别明火、烟雾与油污渗漏，按风险等级推送：明火即时告警，烟雾与渗漏转对应值班人',
        cols: 2,
        items: [
          {
            src: '/images/chemical/detect/env-01-oil-2.webp',
            label: '油污泄露',
            caption: '绿框标出油污泄露与积液范围',
          },
          {
            src: '/images/chemical/detect/env-02-fire-2.webp',
            label: '明火与烟雾',
            caption: '黄框为烟雾扩散范围，青框为明火位置',
          },
        ],
      },
    ],
    imageAlt: '化工园区装置区场景',
  },
  {
    id: 'case-4',
    tag: '轨道交通',
    title: '站台与隧道区间巡检',
    scene: '站台客流密集、隧道区间长，人工巡检覆盖有限，夜间作业风险高',
    approach: '固定点位视觉与巡检机器人组合，识别异物侵限、人员越界与设备异常，巡检数据按线路归档',
    value: '减少夜间人工作业，异常发现更及时，巡检记录可追溯',
    description:
      '站台客流密集、隧道区间长，夜间作业窗口有限。固定点位与巡检机器人组合覆盖，异常按线路归档，便于复盘',
    detections: [
      {
        key: 'platform',
        title: '站台区域',
        desc: '识别跌倒、越线、站台门状态与站台缝隙，事件触发后自动留存前后画面',
        cols: 2,
        items: [
          {
            src: '/images/metro/detect/fall.webp',
            label: '人员跌倒',
            caption: '青框标注跌倒人员，粉框为到场工作人员，触发后留存前后画面',
          },
          {
            src: '/images/metro/detect/gap-object-2.webp',
            label: '站台缝隙',
            caption: '黄框勾出列车与站台门之间的缝隙，监测缝隙异物与人员越界',
          },
          {
            src: '/images/metro/detect/platform-door-2.webp',
            label: '站台门状态',
            caption: '绿框标出整组站台门，青线勾出候车警戒线',
          },
          {
            src: '/images/metro/detect/cross-line-2.webp',
            label: '越过警戒线',
            caption: '蓝框标出候车人员，青线为警戒线，脚部越线即告警',
          },
        ],
      },
      {
        key: 'tunnel',
        title: '通道与隧道',
        desc: '识别通道积水与轨行区人员，按位置和时段推送值班人',
        cols: 2,
        items: [
          {
            src: '/images/metro/detect/water-2.webp',
            label: '通道积水',
            caption: '粉框标出站厅出口积水范围',
          },
          {
            src: '/images/metro/detect/tunnel-staff-2.webp',
            label: '隧道人员',
            caption: '蓝框标出隧道作业人员，紫框为安全帽，粉框为安全服，核对作业时段与穿戴',
          },
        ],
      },
    ],
    breakdown: [
      {
        label: '现场问题',
        text: '站台客流密集、发车间隔短，隧道区间长且照明有限。人工巡检只能安排在夜间停运窗口，时间紧、路线长，异物侵限、人员误入和设备异常往往靠司机或乘客发现，处置被动',
        points: [
          '夜间停运窗口短，一次走不完所有区间',
          '隧道照明差，细小异物和设备异常不易发现',
          '站台高峰拥挤，越界与跌倒难以及时发现',
          '巡检记录分散，问题定位和交接靠描述',
        ],
      },
      {
        label: '我们的做法',
        text: '站台用固定相机看客流、越界与异物，隧道区间用巡检机器人沿轨道或侧壁路线采集，识别侵限异物、人员进入与设备状态。异常自动截取前后画面，按线路和里程归档',
        points: [
          '站台：固定点位覆盖屏蔽门、候车区与端门',
          '隧道：机器人按里程巡检，补固定相机盲区',
          '识别：异物侵限、人员越界、设备异常与积水',
          '记录：告警带线路、里程、时间和前后画面',
          '联动：推送行车值班与维保，按预案处置',
        ],
      },
      {
        label: '带来的变化',
        text: '夜间巡检从人走一遍变成设备跑、人复核，同样的窗口能覆盖更多区间。异常在发生时就被记录，位置精确到里程，行车处置和维保更快，记录也能用于复盘',
        points: [
          '夜间作业量下降，人员从走区间转为复核',
          '异物与越界发现更早，减少行车中断',
          '位置精确到里程，处置路径更短',
          '巡检记录可追溯，支撑维保计划',
        ],
      },
    ],
    lines: ['vision', 'robot'],
    image: '/images/scene-rail-case.webp',
    hero: '/images/scene-rail.webp',
    imageAlt: '地铁车厢与站台巡检场景',
  },
  {
    id: 'case-5',
    tag: '园区安防',
    title: '园区周界智能值守',
    scene: '周界长、出入口多，夜间安保人力紧张，传统报警误报率高',
    approach: '周界相机接入边缘分析，识别翻越、徘徊、烟火与未授权进入，按风险等级分级推送',
    value: '降低误报与值守强度，事件可回放追溯',
    description:
      '周界长、出入口多，传统报警在雨雪和夜间误报偏多。边缘侧先分析再推送，值班人员只看需要处理的事件',
    breakdown: [
      {
        label: '现场问题',
        text: '周界长、出入口多，夜间安保人力紧张，巡逻频次有限。翻越、破坏围栏和车辆滞留主要靠人盯多路画面，容易疲劳漏看；普通移动侦测受树木、雨雪和灯光影响，误报偏多',
        points: [
          '周界长、盲区多，夜间巡逻覆盖有限',
          '多路画面同时盯，值班人容易疲劳漏看',
          '树木、光影、雨雪和动物带来大量误报',
          '事件处置靠口头交接，缺少图片与时间记录',
        ],
      },
      {
        label: '我们的做法',
        text: '周界相机按段覆盖，电子围栏划出重点区。边缘侧先识别人形翻越、徘徊、聚集和车辆滞留，过滤树木、光影与动物造成的误报，再把带图告警推给值班人',
        points: [
          '分段布点：按围栏走向补盲区',
          '行为识别：翻越、徘徊、聚集、越界',
          '误报过滤：排除树木、光影和动物',
          '告警联动：图片、位置、时间一起推送',
          '记录留存：事件按区域和类型归档',
        ],
      },
      {
        label: '带来的变化',
        text: '值守从人巡加盯屏，变成系统先筛、人处理。误报下降后，真实事件不容易被淹没；每起事件都有图有时间，交接、复核和追责都有依据',
        points: [
          '周界全天候覆盖，夜间不留空档',
          '误报减少，值班人专注真实事件',
          '处置更快，事件可回放追溯',
          '数据可用于调整点位和巡逻路线',
        ],
      },
    ],
    detections: [
      {
        key: 'perimeter',
        title: '周界与出入口',
        desc: '沿围栏与出入口布点：识别翻越、围栏破损、通行核验与重点区域违停',
        items: [
          {
            src: '/images/security/detect/climb-fence.webp',
            label: '翻越围栏',
            caption: '青色区域为围栏走向，黄色轮廓为翻越人员，越线即告警',
          },
          {
            src: '/images/security/detect/fence-damage.webp',
            label: '围栏破损',
            caption: '粉色框标出铁丝网被剪开的缺口，按线段定位破损位置',
          },
          {
            src: '/images/security/detect/access-gate.webp',
            label: '实名制通道',
            caption: '浅蓝框为闸机通道，核验刷卡通行并识别尾随进入',
          },
          {
            src: '/images/security/detect/no-parking.webp',
            label: '车辆违停',
            caption: '蓝色框为禁停区标线，红框为违停车辆，占用即告警',
            wide: true,
          },
        ],
      },
    ],
    lines: ['vision', 'agent'],
    image: '/images/scene-security-case.webp',
    hero: '/images/card-vision.webp',
    imageAlt: '园区周界监控相机场景',
  },
  {
    id: 'case-6',
    tag: '数据中心',
    title: '机房环境与设备巡检',
    scene: '机柜密度高，温湿度、指示灯与线缆状态靠人工逐排检查，容易漏检',
    approach: '巡检机器人按通道采集热成像与指示灯状态，异常自动生成工单，对接既有动环系统',
    value: '巡检周期缩短，异常定位更快，记录自动归档',
    description:
      '机柜密度高，温湿度、指示灯与线缆状态靠人工逐排检查。巡检机器人按通道采集热成像与状态图像，异常自动生成工单',
    breakdown: [
      {
        label: '现场问题',
        text: '机柜密度高、通道窄，温湿度、漏水、指示灯和线缆状态靠人工逐排检查，一轮下来耗时长。夜间无人值守，环境异常和告警容易被耽误，巡检记录也多是纸质表格',
        points: [
          '机柜多、通道窄，人工巡检频次受限',
          '夜间无人值守，温湿度与漏水发现滞后',
          '指示灯、告警屏和异味依赖人工判断',
          '记录分散，设备历史状态不连续',
        ],
      },
      {
        label: '我们的做法',
        text: '机房内部署固定相机与传感器，巡检机器人按机柜通道采集可见光与热成像。识别指示灯状态、告警屏字符、人员进出和漏水，环境数据超阈值时联动告警，异常截图留存',
        points: [
          '固定与移动组合：机柜面、通道和出入口',
          '状态识别：指示灯、告警屏与设备外观',
          '环境监测：温湿度、漏水与烟雾',
          '人员管理：进出与滞留识别',
          '联动：阈值告警推值班，异常带图',
        ],
      },
      {
        label: '带来的变化',
        text: '巡检从定时人工变成连续监测，夜间异常能及时推送。设备状态有连续记录，故障定位和容量规划有数据支撑，人工从抄表转为处理异常',
        points: [
          '夜间异常及时发现，减少停机风险',
          '设备状态连续记录，便于定位故障',
          '巡检频次提高，人工投入下降',
          '数据支撑扩容与维保计划',
        ],
      },
    ],
    detections: [
      {
        key: 'equipment',
        title: '设备状态',
        desc: '逐柜核对指示灯、柜面温度与走线情况，异常按机柜和排号定位',
        items: [
          {
            src: '/images/datacenter/detect/led-panel.webp',
            label: '指示灯面板',
            caption: '绿框为整块指示灯面板，红框为 20 路指示灯，逐点核对亮灭与颜色',
          },
          {
            src: '/images/datacenter/detect/thermal.webp',
            label: '红外测温',
            caption: '伪彩热成像，色标 19.3–25℃，亮色区为柜面高温位置',
          },
          {
            src: '/images/datacenter/detect/cabling.webp',
            label: '线缆走线',
            caption: '青色线勾出桥架线缆走向，紫色区域为光纤，按路由核对布线分区',
          },
        ],
      },
      {
        key: 'environment',
        title: '环境与出入',
        desc: '地面积水按范围告警，出入口核验人员通行',
        cols: 2,
        items: [
          {
            src: '/images/datacenter/detect/water.webp',
            label: '柜前积水',
            caption: '青色框为配电柜区域，橙色轮廓为柜前地面积水范围',
          },
          {
            src: '/images/datacenter/detect/turnstile.webp',
            label: '门禁闸机',
            caption: '蓝框为三组闸机通道，核验授权进入并识别尾随',
          },
        ],
      },
    ],
    lines: ['robot', 'software'],
    image: '/images/scene-datacenter-case.webp',
    hero: '/images/card-agent.webp',
    imageAlt: '数据中心机房通道场景',
  },
]

export const processSteps = [
  { title: '需求梳理', desc: '确认场景、现场条件与验收标准' },
  { title: '方案与 PoC', desc: '用小规模试点验证效果，再确定范围' },
  { title: '现场部署', desc: '设备安装、算法调优与系统联调' },
  { title: '运维迭代', desc: '按运行数据持续优化模型与流程' },
]
