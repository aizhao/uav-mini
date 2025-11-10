-- ============================================
-- 更新 users 表结构
-- 添加 role 字段
-- ============================================

USE `uav_community`;

-- 1. 添加 role 字段
ALTER TABLE `users` 
ADD COLUMN `role` TINYINT(1) DEFAULT 0 COMMENT '角色：0-普通用户, 1-管理员' 
AFTER `status`;

-- 2. 创建一个默认管理员账户（用户名：admin，密码：password123456）
INSERT INTO `users` (`username`, `password`, `nickname`, `status`, `role`, `deleted_at`)
VALUES ('admin', '482c811da5d5b4bc6d497ffa98491e38', '管理员', 1, 1, 0)
ON DUPLICATE KEY UPDATE `role` = 1;

-- 或者将现有用户设置为管理员（请将 'your_username' 替换为实际用户名）
-- UPDATE `users` SET `role` = 1 WHERE `username` = 'your_username' AND `deleted_at` = 0;


-- 添加 role 字段
-- ============================================

USE `uav_community`;

-- 1. 添加 role 字段
ALTER TABLE `users` 
ADD COLUMN `role` TINYINT(1) DEFAULT 0 COMMENT '角色：0-普通用户, 1-管理员' 
AFTER `status`;

-- 2. 创建一个默认管理员账户（用户名：admin，密码：password123456）
INSERT INTO `users` (`username`, `password`, `nickname`, `status`, `role`, `deleted_at`)
VALUES ('admin', '482c811da5d5b4bc6d497ffa98491e38', '管理员', 1, 1, 0)
ON DUPLICATE KEY UPDATE `role` = 1;

-- 或者将现有用户设置为管理员（请将 'your_username' 替换为实际用户名）
-- UPDATE `users` SET `role` = 1 WHERE `username` = 'your_username' AND `deleted_at` = 0;


-- 添加 role 字段
-- ============================================

USE `uav_community`;

-- 1. 添加 role 字段
ALTER TABLE `users` 
ADD COLUMN `role` TINYINT(1) DEFAULT 0 COMMENT '角色：0-普通用户, 1-管理员' 
AFTER `status`;

-- 2. 创建一个默认管理员账户（用户名：admin，密码：password123456）
INSERT INTO `users` (`username`, `password`, `nickname`, `status`, `role`, `deleted_at`)
VALUES ('admin', '482c811da5d5b4bc6d497ffa98491e38', '管理员', 1, 1, 0)
ON DUPLICATE KEY UPDATE `role` = 1;

-- 或者将现有用户设置为管理员（请将 'your_username' 替换为实际用户名）
-- UPDATE `users` SET `role` = 1 WHERE `username` = 'your_username' AND `deleted_at` = 0;

