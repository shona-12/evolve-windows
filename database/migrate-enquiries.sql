USE evolve_upvc;

ALTER TABLE enquiries
  MODIFY COLUMN full_name VARCHAR(100) NOT NULL,
  MODIFY COLUMN email VARCHAR(254) NOT NULL,
  MODIFY COLUMN phone VARCHAR(30) NOT NULL,
  MODIFY COLUMN location VARCHAR(100) NULL,
  ADD COLUMN IF NOT EXISTS notification_status
    ENUM('pending', 'sent', 'failed') NOT NULL DEFAULT 'pending';
