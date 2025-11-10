-- ============================================
-- 修复所有表的 deleted_at 字段类型
-- 将 DATETIME 类型改为 TINYINT(1)
-- ============================================

USE `uav_community`;

-- 1. 修改 posts 表
ALTER TABLE `posts` 
MODIFY COLUMN `deleted_at` TINYINT(1) DEFAULT 0 COMMENT '删除标记：0-未删除, 1-已删除';

UPDATE `posts` SET `deleted_at` = 0 WHERE `deleted_at` IS NULL OR `deleted_at` != 0;

-- 2. 检查其他可能需要修改的表
-- comments 表
ALTER TABLE `comments` 
MODIFY COLUMN `deleted_at` TINYINT(1) DEFAULT 0 COMMENT '删除标记：0-未删除, 1-已删除';

UPDATE `comments` SET `deleted_at` = 0 WHERE `deleted_at` IS NULL OR `deleted_at` != 0;

-- hotspots 表  
ALTER TABLE `hotspots` 
MODIFY COLUMN `deleted_at` TINYINT(1) DEFAULT 0 COMMENT '删除标记：0-未删除, 1-已删除';

UPDATE `hotspots` SET `deleted_at` = 0 WHERE `deleted_at` IS NULL OR `deleted_at` != 0;

-- products 表
ALTER TABLE `products` 
MODIFY COLUMN `deleted_at` TINYINT(1) DEFAULT 0 COMMENT '删除标记：0-未删除, 1-已删除';

UPDATE `products` SET `deleted_at` = 0 WHERE `deleted_at` IS NULL OR `deleted_at` != 0;

-- orders 表
ALTER TABLE `orders` 
MODIFY COLUMN `deleted_at` TINYINT(1) DEFAULT 0 COMMENT '删除标记：0-未删除, 1-已删除';

UPDATE `orders` SET `deleted_at` = 0 WHERE `deleted_at` IS NULL OR `deleted_at` != 0;

SELECT 'All tables updated successfully!' AS message;

-- 修复所有表的 deleted_at 字段类型
-- 将 DATETIME 类型改为 TINYINT(1)
-- ============================================

USE `uav_community`;

-- 1. 修改 posts 表
ALTER TABLE `posts` 
MODIFY COLUMN `deleted_at` TINYINT(1) DEFAULT 0 COMMENT '删除标记：0-未删除, 1-已删除';

UPDATE `posts` SET `deleted_at` = 0 WHERE `deleted_at` IS NULL OR `deleted_at` != 0;

-- 2. 检查其他可能需要修改的表
-- comments 表
ALTER TABLE `comments` 
MODIFY COLUMN `deleted_at` TINYINT(1) DEFAULT 0 COMMENT '删除标记：0-未删除, 1-已删除';

UPDATE `comments` SET `deleted_at` = 0 WHERE `deleted_at` IS NULL OR `deleted_at` != 0;

-- hotspots 表  
ALTER TABLE `hotspots` 
MODIFY COLUMN `deleted_at` TINYINT(1) DEFAULT 0 COMMENT '删除标记：0-未删除, 1-已删除';

UPDATE `hotspots` SET `deleted_at` = 0 WHERE `deleted_at` IS NULL OR `deleted_at` != 0;

-- products 表
ALTER TABLE `products` 
MODIFY COLUMN `deleted_at` TINYINT(1) DEFAULT 0 COMMENT '删除标记：0-未删除, 1-已删除';

UPDATE `products` SET `deleted_at` = 0 WHERE `deleted_at` IS NULL OR `deleted_at` != 0;

-- orders 表
ALTER TABLE `orders` 
MODIFY COLUMN `deleted_at` TINYINT(1) DEFAULT 0 COMMENT '删除标记：0-未删除, 1-已删除';

UPDATE `orders` SET `deleted_at` = 0 WHERE `deleted_at` IS NULL OR `deleted_at` != 0;

SELECT 'All tables updated successfully!' AS message;

-- 修复所有表的 deleted_at 字段类型
-- 将 DATETIME 类型改为 TINYINT(1)
-- ============================================

USE `uav_community`;

-- 1. 修改 posts 表
ALTER TABLE `posts` 
MODIFY COLUMN `deleted_at` TINYINT(1) DEFAULT 0 COMMENT '删除标记：0-未删除, 1-已删除';

UPDATE `posts` SET `deleted_at` = 0 WHERE `deleted_at` IS NULL OR `deleted_at` != 0;

-- 2. 检查其他可能需要修改的表
-- comments 表
ALTER TABLE `comments` 
MODIFY COLUMN `deleted_at` TINYINT(1) DEFAULT 0 COMMENT '删除标记：0-未删除, 1-已删除';

UPDATE `comments` SET `deleted_at` = 0 WHERE `deleted_at` IS NULL OR `deleted_at` != 0;

-- hotspots 表  
ALTER TABLE `hotspots` 
MODIFY COLUMN `deleted_at` TINYINT(1) DEFAULT 0 COMMENT '删除标记：0-未删除, 1-已删除';

UPDATE `hotspots` SET `deleted_at` = 0 WHERE `deleted_at` IS NULL OR `deleted_at` != 0;

-- products 表
ALTER TABLE `products` 
MODIFY COLUMN `deleted_at` TINYINT(1) DEFAULT 0 COMMENT '删除标记：0-未删除, 1-已删除';

UPDATE `products` SET `deleted_at` = 0 WHERE `deleted_at` IS NULL OR `deleted_at` != 0;

-- orders 表
ALTER TABLE `orders` 
MODIFY COLUMN `deleted_at` TINYINT(1) DEFAULT 0 COMMENT '删除标记：0-未删除, 1-已删除';

UPDATE `orders` SET `deleted_at` = 0 WHERE `deleted_at` IS NULL OR `deleted_at` != 0;

SELECT 'All tables updated successfully!' AS message;

