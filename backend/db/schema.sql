-- 留言表（库名 zhiqiyun，字符集 utf8mb4）
CREATE TABLE IF NOT EXISTS contact_messages (
  id          BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(40)  NOT NULL,
  phone       VARCHAR(40)  NOT NULL,
  company     VARCHAR(80)  NOT NULL DEFAULT '',
  message     TEXT         NULL,
  ip          VARCHAR(64)  NOT NULL DEFAULT '',
  referer     VARCHAR(255) NOT NULL DEFAULT '',
  user_agent  VARCHAR(255) NOT NULL DEFAULT '',
  status      TINYINT      NOT NULL DEFAULT 0 COMMENT '0未处理 1已联系 2无效',
  created_at  DATETIME(3)  NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  KEY idx_created_at (created_at),
  KEY idx_phone (phone)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 智能助手「小知」对话记录
CREATE TABLE IF NOT EXISTS chat_logs (
  id          BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  session_id  VARCHAR(64) NOT NULL DEFAULT '',
  role        ENUM('user','assistant') NOT NULL,
  content     TEXT NOT NULL,
  ip          VARCHAR(64) NOT NULL DEFAULT '',
  created_at  DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  KEY idx_session (session_id),
  KEY idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
