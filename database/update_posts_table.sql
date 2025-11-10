-- ============================================
-- 更新 posts 表结构
-- 修改 deleted_at 字段类型
-- ============================================

USE `uav_community`;

-- 修改 deleted_at 字段类型为 TINYINT(1)
ALTER TABLE `posts` 
MODIFY COLUMN `deleted_at` TINYINT(1) DEFAULT 0 COMMENT '删除标记：0-未删除, 1-已删除';

-- 更新现有数据：将 NULL 的 deleted_at 设置为 0
UPDATE `posts` SET `deleted_at` = 0 WHERE `deleted_at` IS NULL OR `deleted_at` != 0;

-- 更新 posts 表结构
-- 修改 deleted_at 字段类型
-- ============================================

USE `uav_community`;

-- 修改 deleted_at 字段类型为 TINYINT(1)
ALTER TABLE `posts` 
MODIFY COLUMN `deleted_at` TINYINT(1) DEFAULT 0 COMMENT '删除标记：0-未删除, 1-已删除';

-- 更新现有数据：将 NULL 的 deleted_at 设置为 0
UPDATE `posts` SET `deleted_at` = 0 WHERE `deleted_at` IS NULL OR `deleted_at` != 0;

-- 更新 posts 表结构
-- 修改 deleted_at 字段类型
-- ============================================

USE `uav_community`;

-- 修改 deleted_at 字段类型为 TINYINT(1)
ALTER TABLE `posts` 
MODIFY COLUMN `deleted_at` TINYINT(1) DEFAULT 0 COMMENT '删除标记：0-未删除, 1-已删除';

-- 更新现有数据：将 NULL 的 deleted_at 设置为 0
UPDATE `posts` SET `deleted_at` = 0 WHERE `deleted_at` IS NULL OR `deleted_at` != 0;

