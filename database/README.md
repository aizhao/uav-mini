# 数据库设计文档

## 数据库概述

- **数据库名称**: `uav_community`
- **数据库类型**: MySQL 5.7+
- **字符集**: utf8mb4
- **排序规则**: utf8mb4_unicode_ci
- **引擎**: InnoDB

## 设计原则

1. **统一字段命名**: 使用下划线命名法（snake_case）
2. **主键设计**: 所有表使用 `id` 作为主键，类型为 `BIGINT(20) UNSIGNED`
3. **时间戳**: 所有表包含 `created_at` 和 `updated_at` 字段
4. **软删除**: 重要数据表使用 `deleted_at` 字段实现软删除
5. **状态字段**: 使用 `status` 字段管理数据状态
6. **索引优化**: 为常用查询字段添加索引
7. **外键约束**: 使用外键保证数据完整性

## 表结构说明

### 1. 用户表 (users)

**功能**: 存储用户基本信息

**字段说明**:
- `id`: 用户ID（主键）
- `username`: 用户名（唯一）
- `password`: 密码（加密存储）
- `nickname`: 昵称
- `avatar`: 头像URL
- `gender`: 性别（male/female/secret）
- `age`: 年龄
- `phone`: 手机号（唯一）
- `email`: 邮箱
- `status`: 状态（0-禁用, 1-正常）
- `created_at`: 创建时间
- `updated_at`: 更新时间
- `deleted_at`: 删除时间（软删除）

**索引**:
- `uk_username`: 用户名唯一索引
- `uk_phone`: 手机号唯一索引
- `idx_status`: 状态索引
- `idx_created_at`: 创建时间索引

### 2. 商品分类表 (product_categories)

**功能**: 存储商品分类信息

**字段说明**:
- `id`: 分类ID（主键）
- `name`: 分类名称
- `icon`: 分类图标
- `sort`: 排序值（越大越靠前）
- `status`: 状态（0-禁用, 1-启用）
- `created_at`: 创建时间
- `updated_at`: 更新时间
- `deleted_at`: 删除时间（软删除）

**索引**:
- `idx_status`: 状态索引
- `idx_sort`: 排序索引

### 3. 商品表 (products)

**功能**: 存储商品信息

**字段说明**:
- `id`: 商品ID（主键）
- `category_id`: 分类ID（外键）
- `name`: 商品名称
- `description`: 商品描述
- `price`: 价格
- `original_price`: 原价
- `stock`: 库存
- `sales`: 销量
- `image`: 主图URL
- `model3d_url`: 3D模型URL
- `status`: 状态（0-下架, 1-上架）
- `is_hot`: 是否热门（0-否, 1-是）
- `sort`: 排序值（越大越靠前）
- `created_at`: 创建时间
- `updated_at`: 更新时间
- `deleted_at`: 删除时间（软删除）

**索引**:
- `idx_category_id`: 分类ID索引
- `idx_status`: 状态索引
- `idx_is_hot`: 热门索引
- `idx_sort`: 排序索引
- `idx_created_at`: 创建时间索引

**外键**:
- `fk_products_category`: 关联商品分类表

### 4. 商品图片表 (product_images)

**功能**: 存储商品图片信息

**字段说明**:
- `id`: 图片ID（主键）
- `product_id`: 商品ID（外键）
- `image_url`: 图片URL
- `sort`: 排序值（越小越靠前）
- `type`: 图片类型（1-商品图, 2-详情图）
- `created_at`: 创建时间

**索引**:
- `idx_product_id`: 商品ID索引
- `idx_type`: 图片类型索引
- `idx_sort`: 排序索引

**外键**:
- `fk_product_images_product`: 关联商品表（级联删除）

### 5. 商品参数表 (product_params)

**功能**: 存储商品详细参数

**字段说明**:
- `id`: 参数ID（主键）
- `product_id`: 商品ID（外键）
- `param_name`: 参数名称
- `param_value`: 参数值
- `sort`: 排序值
- `created_at`: 创建时间

**索引**:
- `idx_product_id`: 商品ID索引

**外键**:
- `fk_product_params_product`: 关联商品表（级联删除）

### 6. 收货地址表 (addresses)

**功能**: 存储用户收货地址

**字段说明**:
- `id`: 地址ID（主键）
- `user_id`: 用户ID（外键）
- `name`: 收货人姓名
- `phone`: 收货人手机号
- `province`: 省份
- `city`: 城市
- `district`: 区/县
- `detail`: 详细地址
- `is_default`: 是否默认地址（0-否, 1-是）
- `created_at`: 创建时间
- `updated_at`: 更新时间
- `deleted_at`: 删除时间（软删除）

**索引**:
- `idx_user_id`: 用户ID索引
- `idx_is_default`: 默认地址索引

**外键**:
- `fk_addresses_user`: 关联用户表（级联删除）

### 7. 购物车表 (cart)

**功能**: 存储用户购物车信息

**字段说明**:
- `id`: 购物车ID（主键）
- `user_id`: 用户ID（外键）
- `product_id`: 商品ID（外键）
- `quantity`: 数量
- `created_at`: 创建时间
- `updated_at`: 更新时间

**索引**:
- `uk_user_product`: 用户ID和商品ID唯一索引（防止重复添加）
- `idx_user_id`: 用户ID索引
- `idx_product_id`: 商品ID索引

**外键**:
- `fk_cart_user`: 关联用户表（级联删除）
- `fk_cart_product`: 关联商品表（级联删除）

### 8. 订单表 (orders)

**功能**: 存储订单信息

**字段说明**:
- `id`: 订单ID（主键）
- `order_no`: 订单号（唯一）
- `user_id`: 用户ID（外键）
- `address_id`: 收货地址ID（外键）
- `total_amount`: 订单总金额
- `pay_amount`: 实付金额
- `status`: 订单状态（0-待付款, 1-待发货, 2-待收货, 3-已完成, 4-已取消, 5-已退款）
- `pay_status`: 支付状态（0-未支付, 1-已支付）
- `pay_time`: 支付时间
- `pay_type`: 支付方式（wechat-微信, alipay-支付宝）
- `delivery_time`: 发货时间
- `receive_time`: 收货时间
- `cancel_time`: 取消时间
- `cancel_reason`: 取消原因
- `remark`: 订单备注
- `created_at`: 创建时间
- `updated_at`: 更新时间

**索引**:
- `uk_order_no`: 订单号唯一索引
- `idx_user_id`: 用户ID索引
- `idx_status`: 订单状态索引
- `idx_pay_status`: 支付状态索引
- `idx_created_at`: 创建时间索引

**外键**:
- `fk_orders_user`: 关联用户表
- `fk_orders_address`: 关联地址表

### 9. 订单项表 (order_items)

**功能**: 存储订单明细信息

**字段说明**:
- `id`: 订单项ID（主键）
- `order_id`: 订单ID（外键）
- `product_id`: 商品ID（外键）
- `product_name`: 商品名称（快照）
- `product_image`: 商品图片（快照）
- `product_price`: 商品价格（快照）
- `quantity`: 数量
- `total_amount`: 小计金额
- `created_at`: 创建时间

**索引**:
- `idx_order_id`: 订单ID索引
- `idx_product_id`: 商品ID索引

**外键**:
- `fk_order_items_order`: 关联订单表（级联删除）
- `fk_order_items_product`: 关联商品表

**说明**: 使用快照字段保存订单时的商品信息，即使商品信息变更也不会影响历史订单。

### 10. 帖子分类表 (post_categories)

**功能**: 存储社区帖子分类信息

**字段说明**:
- `id`: 分类ID（主键）
- `name`: 分类名称
- `icon`: 分类图标
- `sort`: 排序值（越大越靠前）
- `status`: 状态（0-禁用, 1-启用）
- `created_at`: 创建时间
- `updated_at`: 更新时间
- `deleted_at`: 删除时间（软删除）

**索引**:
- `idx_status`: 状态索引
- `idx_sort`: 排序索引

### 11. 帖子表 (posts)

**功能**: 存储社区帖子信息

**字段说明**:
- `id`: 帖子ID（主键）
- `user_id`: 用户ID（外键）
- `category_id`: 分类ID（外键）
- `title`: 标题
- `content`: 内容
- `like_count`: 点赞数
- `comment_count`: 评论数
- `view_count`: 浏览量
- `is_hot`: 是否热门（0-否, 1-是）
- `status`: 状态（0-待审核, 1-已发布, 2-已删除）
- `created_at`: 创建时间
- `updated_at`: 更新时间
- `deleted_at`: 删除时间（软删除）

**索引**:
- `idx_user_id`: 用户ID索引
- `idx_category_id`: 分类ID索引
- `idx_status`: 状态索引
- `idx_is_hot`: 热门索引
- `idx_created_at`: 创建时间索引

**外键**:
- `fk_posts_user`: 关联用户表（级联删除）
- `fk_posts_category`: 关联帖子分类表

### 12. 帖子图片表 (post_images)

**功能**: 存储帖子图片信息

**字段说明**:
- `id`: 图片ID（主键）
- `post_id`: 帖子ID（外键）
- `image_url`: 图片URL
- `sort`: 排序值（越小越靠前）
- `created_at`: 创建时间

**索引**:
- `idx_post_id`: 帖子ID索引
- `idx_sort`: 排序索引

**外键**:
- `fk_post_images_post`: 关联帖子表（级联删除）

### 13. 评论表 (comments)

**功能**: 存储评论信息（支持多级回复）

**字段说明**:
- `id`: 评论ID（主键）
- `post_id`: 帖子ID（外键）
- `user_id`: 用户ID（外键）
- `parent_id`: 父评论ID（回复评论时使用）
- `content`: 评论内容
- `like_count`: 点赞数
- `status`: 状态（0-待审核, 1-已发布, 2-已删除）
- `created_at`: 创建时间
- `updated_at`: 更新时间
- `deleted_at`: 删除时间（软删除）

**索引**:
- `idx_post_id`: 帖子ID索引
- `idx_user_id`: 用户ID索引
- `idx_parent_id`: 父评论ID索引
- `idx_created_at`: 创建时间索引

**外键**:
- `fk_comments_post`: 关联帖子表（级联删除）
- `fk_comments_user`: 关联用户表（级联删除）
- `fk_comments_parent`: 关联评论表（级联删除，实现多级回复）

### 14. 点赞表 (likes)

**功能**: 存储点赞记录（支持帖子和评论）

**字段说明**:
- `id`: 点赞ID（主键）
- `user_id`: 用户ID（外键）
- `target_type`: 目标类型（post-帖子, comment-评论）
- `target_id`: 目标ID
- `created_at`: 创建时间

**索引**:
- `uk_user_target`: 用户ID、目标类型、目标ID唯一索引（防止重复点赞）
- `idx_target`: 目标类型和目标ID索引
- `idx_user_id`: 用户ID索引

**外键**:
- `fk_likes_user`: 关联用户表（级联删除）

**说明**: 使用 `target_type` 和 `target_id` 实现多态关联，支持对帖子和评论的点赞。

### 15. 热点资讯表 (hotspots)

**功能**: 存储热点资讯信息

**字段说明**:
- `id`: 资讯ID（主键）
- `title`: 标题
- `description`: 简介
- `content`: 内容
- `image`: 封面图
- `view_count`: 浏览量
- `like_count`: 点赞数
- `is_hot`: 是否热门（0-否, 1-是）
- `status`: 状态（0-待发布, 1-已发布, 2-已下线）
- `sort`: 排序值（越大越靠前）
- `created_at`: 创建时间
- `updated_at`: 更新时间
- `deleted_at`: 删除时间（软删除）

**索引**:
- `idx_status`: 状态索引
- `idx_is_hot`: 热门索引
- `idx_sort`: 排序索引
- `idx_created_at`: 创建时间索引

### 16. 轮播图表 (banners)

**功能**: 存储首页轮播图信息

**字段说明**:
- `id`: 轮播图ID（主键）
- `title`: 标题
- `image`: 图片URL
- `url`: 跳转链接
- `type`: 类型（product-商品, post-帖子, hotspot-资讯, url-外部链接）
- `target_id`: 目标ID（根据type确定）
- `sort`: 排序值（越大越靠前）
- `status`: 状态（0-禁用, 1-启用）
- `start_time`: 开始时间
- `end_time`: 结束时间
- `created_at`: 创建时间
- `updated_at`: 更新时间

**索引**:
- `idx_status`: 状态索引
- `idx_sort`: 排序索引
- `idx_start_end_time`: 开始时间和结束时间索引

## 表关系图

```
users (用户)
  ├── addresses (地址) [1:N]
  ├── cart (购物车) [1:N]
  ├── orders (订单) [1:N]
  ├── posts (帖子) [1:N]
  └── comments (评论) [1:N]
  └── likes (点赞) [1:N]

product_categories (商品分类)
  └── products (商品) [1:N]

products (商品)
  ├── product_images (商品图片) [1:N]
  ├── product_params (商品参数) [1:N]
  ├── cart (购物车) [1:N]
  └── order_items (订单项) [1:N]

orders (订单)
  ├── addresses (地址) [N:1]
  └── order_items (订单项) [1:N]

post_categories (帖子分类)
  └── posts (帖子) [1:N]

posts (帖子)
  ├── post_images (帖子图片) [1:N]
  ├── comments (评论) [1:N]
  └── likes (点赞) [1:N] (通过target_type和target_id)

comments (评论)
  ├── comments (子评论) [1:N] (通过parent_id)
  └── likes (点赞) [1:N] (通过target_type和target_id)
```

## 使用说明

### 1. 创建数据库

```bash
# 登录MySQL
mysql -u root -p

# 执行SQL文件
source /path/to/schema.sql
```

### 2. 初始化数据

SQL文件中已包含初始化数据：
- 商品分类数据
- 帖子分类数据
- 测试用户数据（密码需要在后端加密）
- 轮播图数据

### 3. 注意事项

1. **密码加密**: 测试用户的密码需要在后端使用BCrypt或其他加密算法加密
2. **索引优化**: 根据实际查询场景调整索引
3. **软删除**: 使用 `deleted_at` 字段实现软删除，查询时需要过滤
4. **外键约束**: 生产环境可以考虑关闭外键约束以提高性能
5. **数据备份**: 定期备份数据库

## 扩展建议

1. **用户积分表**: 记录用户积分和积分变动记录
2. **收藏表**: 记录用户收藏的商品和帖子
3. **消息表**: 记录系统消息和用户消息
4. **订单日志表**: 记录订单状态变更日志
5. **商品评价表**: 记录用户对商品的评价
6. **优惠券表**: 记录优惠券信息
7. **物流表**: 记录订单物流信息

## 性能优化建议

1. **分库分表**: 当数据量较大时，可以考虑分库分表
2. **读写分离**: 使用主从复制实现读写分离
3. **缓存**: 对热点数据使用Redis缓存
4. **索引优化**: 根据查询场景优化索引
5. **SQL优化**: 避免N+1查询，使用批量查询
6. **分页优化**: 使用游标分页替代偏移量分页


## 数据库概述

- **数据库名称**: `uav_community`
- **数据库类型**: MySQL 5.7+
- **字符集**: utf8mb4
- **排序规则**: utf8mb4_unicode_ci
- **引擎**: InnoDB

## 设计原则

1. **统一字段命名**: 使用下划线命名法（snake_case）
2. **主键设计**: 所有表使用 `id` 作为主键，类型为 `BIGINT(20) UNSIGNED`
3. **时间戳**: 所有表包含 `created_at` 和 `updated_at` 字段
4. **软删除**: 重要数据表使用 `deleted_at` 字段实现软删除
5. **状态字段**: 使用 `status` 字段管理数据状态
6. **索引优化**: 为常用查询字段添加索引
7. **外键约束**: 使用外键保证数据完整性

## 表结构说明

### 1. 用户表 (users)

**功能**: 存储用户基本信息

**字段说明**:
- `id`: 用户ID（主键）
- `username`: 用户名（唯一）
- `password`: 密码（加密存储）
- `nickname`: 昵称
- `avatar`: 头像URL
- `gender`: 性别（male/female/secret）
- `age`: 年龄
- `phone`: 手机号（唯一）
- `email`: 邮箱
- `status`: 状态（0-禁用, 1-正常）
- `created_at`: 创建时间
- `updated_at`: 更新时间
- `deleted_at`: 删除时间（软删除）

**索引**:
- `uk_username`: 用户名唯一索引
- `uk_phone`: 手机号唯一索引
- `idx_status`: 状态索引
- `idx_created_at`: 创建时间索引

### 2. 商品分类表 (product_categories)

**功能**: 存储商品分类信息

**字段说明**:
- `id`: 分类ID（主键）
- `name`: 分类名称
- `icon`: 分类图标
- `sort`: 排序值（越大越靠前）
- `status`: 状态（0-禁用, 1-启用）
- `created_at`: 创建时间
- `updated_at`: 更新时间
- `deleted_at`: 删除时间（软删除）

**索引**:
- `idx_status`: 状态索引
- `idx_sort`: 排序索引

### 3. 商品表 (products)

**功能**: 存储商品信息

**字段说明**:
- `id`: 商品ID（主键）
- `category_id`: 分类ID（外键）
- `name`: 商品名称
- `description`: 商品描述
- `price`: 价格
- `original_price`: 原价
- `stock`: 库存
- `sales`: 销量
- `image`: 主图URL
- `model3d_url`: 3D模型URL
- `status`: 状态（0-下架, 1-上架）
- `is_hot`: 是否热门（0-否, 1-是）
- `sort`: 排序值（越大越靠前）
- `created_at`: 创建时间
- `updated_at`: 更新时间
- `deleted_at`: 删除时间（软删除）

**索引**:
- `idx_category_id`: 分类ID索引
- `idx_status`: 状态索引
- `idx_is_hot`: 热门索引
- `idx_sort`: 排序索引
- `idx_created_at`: 创建时间索引

**外键**:
- `fk_products_category`: 关联商品分类表

### 4. 商品图片表 (product_images)

**功能**: 存储商品图片信息

**字段说明**:
- `id`: 图片ID（主键）
- `product_id`: 商品ID（外键）
- `image_url`: 图片URL
- `sort`: 排序值（越小越靠前）
- `type`: 图片类型（1-商品图, 2-详情图）
- `created_at`: 创建时间

**索引**:
- `idx_product_id`: 商品ID索引
- `idx_type`: 图片类型索引
- `idx_sort`: 排序索引

**外键**:
- `fk_product_images_product`: 关联商品表（级联删除）

### 5. 商品参数表 (product_params)

**功能**: 存储商品详细参数

**字段说明**:
- `id`: 参数ID（主键）
- `product_id`: 商品ID（外键）
- `param_name`: 参数名称
- `param_value`: 参数值
- `sort`: 排序值
- `created_at`: 创建时间

**索引**:
- `idx_product_id`: 商品ID索引

**外键**:
- `fk_product_params_product`: 关联商品表（级联删除）

### 6. 收货地址表 (addresses)

**功能**: 存储用户收货地址

**字段说明**:
- `id`: 地址ID（主键）
- `user_id`: 用户ID（外键）
- `name`: 收货人姓名
- `phone`: 收货人手机号
- `province`: 省份
- `city`: 城市
- `district`: 区/县
- `detail`: 详细地址
- `is_default`: 是否默认地址（0-否, 1-是）
- `created_at`: 创建时间
- `updated_at`: 更新时间
- `deleted_at`: 删除时间（软删除）

**索引**:
- `idx_user_id`: 用户ID索引
- `idx_is_default`: 默认地址索引

**外键**:
- `fk_addresses_user`: 关联用户表（级联删除）

### 7. 购物车表 (cart)

**功能**: 存储用户购物车信息

**字段说明**:
- `id`: 购物车ID（主键）
- `user_id`: 用户ID（外键）
- `product_id`: 商品ID（外键）
- `quantity`: 数量
- `created_at`: 创建时间
- `updated_at`: 更新时间

**索引**:
- `uk_user_product`: 用户ID和商品ID唯一索引（防止重复添加）
- `idx_user_id`: 用户ID索引
- `idx_product_id`: 商品ID索引

**外键**:
- `fk_cart_user`: 关联用户表（级联删除）
- `fk_cart_product`: 关联商品表（级联删除）

### 8. 订单表 (orders)

**功能**: 存储订单信息

**字段说明**:
- `id`: 订单ID（主键）
- `order_no`: 订单号（唯一）
- `user_id`: 用户ID（外键）
- `address_id`: 收货地址ID（外键）
- `total_amount`: 订单总金额
- `pay_amount`: 实付金额
- `status`: 订单状态（0-待付款, 1-待发货, 2-待收货, 3-已完成, 4-已取消, 5-已退款）
- `pay_status`: 支付状态（0-未支付, 1-已支付）
- `pay_time`: 支付时间
- `pay_type`: 支付方式（wechat-微信, alipay-支付宝）
- `delivery_time`: 发货时间
- `receive_time`: 收货时间
- `cancel_time`: 取消时间
- `cancel_reason`: 取消原因
- `remark`: 订单备注
- `created_at`: 创建时间
- `updated_at`: 更新时间

**索引**:
- `uk_order_no`: 订单号唯一索引
- `idx_user_id`: 用户ID索引
- `idx_status`: 订单状态索引
- `idx_pay_status`: 支付状态索引
- `idx_created_at`: 创建时间索引

**外键**:
- `fk_orders_user`: 关联用户表
- `fk_orders_address`: 关联地址表

### 9. 订单项表 (order_items)

**功能**: 存储订单明细信息

**字段说明**:
- `id`: 订单项ID（主键）
- `order_id`: 订单ID（外键）
- `product_id`: 商品ID（外键）
- `product_name`: 商品名称（快照）
- `product_image`: 商品图片（快照）
- `product_price`: 商品价格（快照）
- `quantity`: 数量
- `total_amount`: 小计金额
- `created_at`: 创建时间

**索引**:
- `idx_order_id`: 订单ID索引
- `idx_product_id`: 商品ID索引

**外键**:
- `fk_order_items_order`: 关联订单表（级联删除）
- `fk_order_items_product`: 关联商品表

**说明**: 使用快照字段保存订单时的商品信息，即使商品信息变更也不会影响历史订单。

### 10. 帖子分类表 (post_categories)

**功能**: 存储社区帖子分类信息

**字段说明**:
- `id`: 分类ID（主键）
- `name`: 分类名称
- `icon`: 分类图标
- `sort`: 排序值（越大越靠前）
- `status`: 状态（0-禁用, 1-启用）
- `created_at`: 创建时间
- `updated_at`: 更新时间
- `deleted_at`: 删除时间（软删除）

**索引**:
- `idx_status`: 状态索引
- `idx_sort`: 排序索引

### 11. 帖子表 (posts)

**功能**: 存储社区帖子信息

**字段说明**:
- `id`: 帖子ID（主键）
- `user_id`: 用户ID（外键）
- `category_id`: 分类ID（外键）
- `title`: 标题
- `content`: 内容
- `like_count`: 点赞数
- `comment_count`: 评论数
- `view_count`: 浏览量
- `is_hot`: 是否热门（0-否, 1-是）
- `status`: 状态（0-待审核, 1-已发布, 2-已删除）
- `created_at`: 创建时间
- `updated_at`: 更新时间
- `deleted_at`: 删除时间（软删除）

**索引**:
- `idx_user_id`: 用户ID索引
- `idx_category_id`: 分类ID索引
- `idx_status`: 状态索引
- `idx_is_hot`: 热门索引
- `idx_created_at`: 创建时间索引

**外键**:
- `fk_posts_user`: 关联用户表（级联删除）
- `fk_posts_category`: 关联帖子分类表

### 12. 帖子图片表 (post_images)

**功能**: 存储帖子图片信息

**字段说明**:
- `id`: 图片ID（主键）
- `post_id`: 帖子ID（外键）
- `image_url`: 图片URL
- `sort`: 排序值（越小越靠前）
- `created_at`: 创建时间

**索引**:
- `idx_post_id`: 帖子ID索引
- `idx_sort`: 排序索引

**外键**:
- `fk_post_images_post`: 关联帖子表（级联删除）

### 13. 评论表 (comments)

**功能**: 存储评论信息（支持多级回复）

**字段说明**:
- `id`: 评论ID（主键）
- `post_id`: 帖子ID（外键）
- `user_id`: 用户ID（外键）
- `parent_id`: 父评论ID（回复评论时使用）
- `content`: 评论内容
- `like_count`: 点赞数
- `status`: 状态（0-待审核, 1-已发布, 2-已删除）
- `created_at`: 创建时间
- `updated_at`: 更新时间
- `deleted_at`: 删除时间（软删除）

**索引**:
- `idx_post_id`: 帖子ID索引
- `idx_user_id`: 用户ID索引
- `idx_parent_id`: 父评论ID索引
- `idx_created_at`: 创建时间索引

**外键**:
- `fk_comments_post`: 关联帖子表（级联删除）
- `fk_comments_user`: 关联用户表（级联删除）
- `fk_comments_parent`: 关联评论表（级联删除，实现多级回复）

### 14. 点赞表 (likes)

**功能**: 存储点赞记录（支持帖子和评论）

**字段说明**:
- `id`: 点赞ID（主键）
- `user_id`: 用户ID（外键）
- `target_type`: 目标类型（post-帖子, comment-评论）
- `target_id`: 目标ID
- `created_at`: 创建时间

**索引**:
- `uk_user_target`: 用户ID、目标类型、目标ID唯一索引（防止重复点赞）
- `idx_target`: 目标类型和目标ID索引
- `idx_user_id`: 用户ID索引

**外键**:
- `fk_likes_user`: 关联用户表（级联删除）

**说明**: 使用 `target_type` 和 `target_id` 实现多态关联，支持对帖子和评论的点赞。

### 15. 热点资讯表 (hotspots)

**功能**: 存储热点资讯信息

**字段说明**:
- `id`: 资讯ID（主键）
- `title`: 标题
- `description`: 简介
- `content`: 内容
- `image`: 封面图
- `view_count`: 浏览量
- `like_count`: 点赞数
- `is_hot`: 是否热门（0-否, 1-是）
- `status`: 状态（0-待发布, 1-已发布, 2-已下线）
- `sort`: 排序值（越大越靠前）
- `created_at`: 创建时间
- `updated_at`: 更新时间
- `deleted_at`: 删除时间（软删除）

**索引**:
- `idx_status`: 状态索引
- `idx_is_hot`: 热门索引
- `idx_sort`: 排序索引
- `idx_created_at`: 创建时间索引

### 16. 轮播图表 (banners)

**功能**: 存储首页轮播图信息

**字段说明**:
- `id`: 轮播图ID（主键）
- `title`: 标题
- `image`: 图片URL
- `url`: 跳转链接
- `type`: 类型（product-商品, post-帖子, hotspot-资讯, url-外部链接）
- `target_id`: 目标ID（根据type确定）
- `sort`: 排序值（越大越靠前）
- `status`: 状态（0-禁用, 1-启用）
- `start_time`: 开始时间
- `end_time`: 结束时间
- `created_at`: 创建时间
- `updated_at`: 更新时间

**索引**:
- `idx_status`: 状态索引
- `idx_sort`: 排序索引
- `idx_start_end_time`: 开始时间和结束时间索引

## 表关系图

```
users (用户)
  ├── addresses (地址) [1:N]
  ├── cart (购物车) [1:N]
  ├── orders (订单) [1:N]
  ├── posts (帖子) [1:N]
  └── comments (评论) [1:N]
  └── likes (点赞) [1:N]

product_categories (商品分类)
  └── products (商品) [1:N]

products (商品)
  ├── product_images (商品图片) [1:N]
  ├── product_params (商品参数) [1:N]
  ├── cart (购物车) [1:N]
  └── order_items (订单项) [1:N]

orders (订单)
  ├── addresses (地址) [N:1]
  └── order_items (订单项) [1:N]

post_categories (帖子分类)
  └── posts (帖子) [1:N]

posts (帖子)
  ├── post_images (帖子图片) [1:N]
  ├── comments (评论) [1:N]
  └── likes (点赞) [1:N] (通过target_type和target_id)

comments (评论)
  ├── comments (子评论) [1:N] (通过parent_id)
  └── likes (点赞) [1:N] (通过target_type和target_id)
```

## 使用说明

### 1. 创建数据库

```bash
# 登录MySQL
mysql -u root -p

# 执行SQL文件
source /path/to/schema.sql
```

### 2. 初始化数据

SQL文件中已包含初始化数据：
- 商品分类数据
- 帖子分类数据
- 测试用户数据（密码需要在后端加密）
- 轮播图数据

### 3. 注意事项

1. **密码加密**: 测试用户的密码需要在后端使用BCrypt或其他加密算法加密
2. **索引优化**: 根据实际查询场景调整索引
3. **软删除**: 使用 `deleted_at` 字段实现软删除，查询时需要过滤
4. **外键约束**: 生产环境可以考虑关闭外键约束以提高性能
5. **数据备份**: 定期备份数据库

## 扩展建议

1. **用户积分表**: 记录用户积分和积分变动记录
2. **收藏表**: 记录用户收藏的商品和帖子
3. **消息表**: 记录系统消息和用户消息
4. **订单日志表**: 记录订单状态变更日志
5. **商品评价表**: 记录用户对商品的评价
6. **优惠券表**: 记录优惠券信息
7. **物流表**: 记录订单物流信息

## 性能优化建议

1. **分库分表**: 当数据量较大时，可以考虑分库分表
2. **读写分离**: 使用主从复制实现读写分离
3. **缓存**: 对热点数据使用Redis缓存
4. **索引优化**: 根据查询场景优化索引
5. **SQL优化**: 避免N+1查询，使用批量查询
6. **分页优化**: 使用游标分页替代偏移量分页


## 数据库概述

- **数据库名称**: `uav_community`
- **数据库类型**: MySQL 5.7+
- **字符集**: utf8mb4
- **排序规则**: utf8mb4_unicode_ci
- **引擎**: InnoDB

## 设计原则

1. **统一字段命名**: 使用下划线命名法（snake_case）
2. **主键设计**: 所有表使用 `id` 作为主键，类型为 `BIGINT(20) UNSIGNED`
3. **时间戳**: 所有表包含 `created_at` 和 `updated_at` 字段
4. **软删除**: 重要数据表使用 `deleted_at` 字段实现软删除
5. **状态字段**: 使用 `status` 字段管理数据状态
6. **索引优化**: 为常用查询字段添加索引
7. **外键约束**: 使用外键保证数据完整性

## 表结构说明

### 1. 用户表 (users)

**功能**: 存储用户基本信息

**字段说明**:
- `id`: 用户ID（主键）
- `username`: 用户名（唯一）
- `password`: 密码（加密存储）
- `nickname`: 昵称
- `avatar`: 头像URL
- `gender`: 性别（male/female/secret）
- `age`: 年龄
- `phone`: 手机号（唯一）
- `email`: 邮箱
- `status`: 状态（0-禁用, 1-正常）
- `created_at`: 创建时间
- `updated_at`: 更新时间
- `deleted_at`: 删除时间（软删除）

**索引**:
- `uk_username`: 用户名唯一索引
- `uk_phone`: 手机号唯一索引
- `idx_status`: 状态索引
- `idx_created_at`: 创建时间索引

### 2. 商品分类表 (product_categories)

**功能**: 存储商品分类信息

**字段说明**:
- `id`: 分类ID（主键）
- `name`: 分类名称
- `icon`: 分类图标
- `sort`: 排序值（越大越靠前）
- `status`: 状态（0-禁用, 1-启用）
- `created_at`: 创建时间
- `updated_at`: 更新时间
- `deleted_at`: 删除时间（软删除）

**索引**:
- `idx_status`: 状态索引
- `idx_sort`: 排序索引

### 3. 商品表 (products)

**功能**: 存储商品信息

**字段说明**:
- `id`: 商品ID（主键）
- `category_id`: 分类ID（外键）
- `name`: 商品名称
- `description`: 商品描述
- `price`: 价格
- `original_price`: 原价
- `stock`: 库存
- `sales`: 销量
- `image`: 主图URL
- `model3d_url`: 3D模型URL
- `status`: 状态（0-下架, 1-上架）
- `is_hot`: 是否热门（0-否, 1-是）
- `sort`: 排序值（越大越靠前）
- `created_at`: 创建时间
- `updated_at`: 更新时间
- `deleted_at`: 删除时间（软删除）

**索引**:
- `idx_category_id`: 分类ID索引
- `idx_status`: 状态索引
- `idx_is_hot`: 热门索引
- `idx_sort`: 排序索引
- `idx_created_at`: 创建时间索引

**外键**:
- `fk_products_category`: 关联商品分类表

### 4. 商品图片表 (product_images)

**功能**: 存储商品图片信息

**字段说明**:
- `id`: 图片ID（主键）
- `product_id`: 商品ID（外键）
- `image_url`: 图片URL
- `sort`: 排序值（越小越靠前）
- `type`: 图片类型（1-商品图, 2-详情图）
- `created_at`: 创建时间

**索引**:
- `idx_product_id`: 商品ID索引
- `idx_type`: 图片类型索引
- `idx_sort`: 排序索引

**外键**:
- `fk_product_images_product`: 关联商品表（级联删除）

### 5. 商品参数表 (product_params)

**功能**: 存储商品详细参数

**字段说明**:
- `id`: 参数ID（主键）
- `product_id`: 商品ID（外键）
- `param_name`: 参数名称
- `param_value`: 参数值
- `sort`: 排序值
- `created_at`: 创建时间

**索引**:
- `idx_product_id`: 商品ID索引

**外键**:
- `fk_product_params_product`: 关联商品表（级联删除）

### 6. 收货地址表 (addresses)

**功能**: 存储用户收货地址

**字段说明**:
- `id`: 地址ID（主键）
- `user_id`: 用户ID（外键）
- `name`: 收货人姓名
- `phone`: 收货人手机号
- `province`: 省份
- `city`: 城市
- `district`: 区/县
- `detail`: 详细地址
- `is_default`: 是否默认地址（0-否, 1-是）
- `created_at`: 创建时间
- `updated_at`: 更新时间
- `deleted_at`: 删除时间（软删除）

**索引**:
- `idx_user_id`: 用户ID索引
- `idx_is_default`: 默认地址索引

**外键**:
- `fk_addresses_user`: 关联用户表（级联删除）

### 7. 购物车表 (cart)

**功能**: 存储用户购物车信息

**字段说明**:
- `id`: 购物车ID（主键）
- `user_id`: 用户ID（外键）
- `product_id`: 商品ID（外键）
- `quantity`: 数量
- `created_at`: 创建时间
- `updated_at`: 更新时间

**索引**:
- `uk_user_product`: 用户ID和商品ID唯一索引（防止重复添加）
- `idx_user_id`: 用户ID索引
- `idx_product_id`: 商品ID索引

**外键**:
- `fk_cart_user`: 关联用户表（级联删除）
- `fk_cart_product`: 关联商品表（级联删除）

### 8. 订单表 (orders)

**功能**: 存储订单信息

**字段说明**:
- `id`: 订单ID（主键）
- `order_no`: 订单号（唯一）
- `user_id`: 用户ID（外键）
- `address_id`: 收货地址ID（外键）
- `total_amount`: 订单总金额
- `pay_amount`: 实付金额
- `status`: 订单状态（0-待付款, 1-待发货, 2-待收货, 3-已完成, 4-已取消, 5-已退款）
- `pay_status`: 支付状态（0-未支付, 1-已支付）
- `pay_time`: 支付时间
- `pay_type`: 支付方式（wechat-微信, alipay-支付宝）
- `delivery_time`: 发货时间
- `receive_time`: 收货时间
- `cancel_time`: 取消时间
- `cancel_reason`: 取消原因
- `remark`: 订单备注
- `created_at`: 创建时间
- `updated_at`: 更新时间

**索引**:
- `uk_order_no`: 订单号唯一索引
- `idx_user_id`: 用户ID索引
- `idx_status`: 订单状态索引
- `idx_pay_status`: 支付状态索引
- `idx_created_at`: 创建时间索引

**外键**:
- `fk_orders_user`: 关联用户表
- `fk_orders_address`: 关联地址表

### 9. 订单项表 (order_items)

**功能**: 存储订单明细信息

**字段说明**:
- `id`: 订单项ID（主键）
- `order_id`: 订单ID（外键）
- `product_id`: 商品ID（外键）
- `product_name`: 商品名称（快照）
- `product_image`: 商品图片（快照）
- `product_price`: 商品价格（快照）
- `quantity`: 数量
- `total_amount`: 小计金额
- `created_at`: 创建时间

**索引**:
- `idx_order_id`: 订单ID索引
- `idx_product_id`: 商品ID索引

**外键**:
- `fk_order_items_order`: 关联订单表（级联删除）
- `fk_order_items_product`: 关联商品表

**说明**: 使用快照字段保存订单时的商品信息，即使商品信息变更也不会影响历史订单。

### 10. 帖子分类表 (post_categories)

**功能**: 存储社区帖子分类信息

**字段说明**:
- `id`: 分类ID（主键）
- `name`: 分类名称
- `icon`: 分类图标
- `sort`: 排序值（越大越靠前）
- `status`: 状态（0-禁用, 1-启用）
- `created_at`: 创建时间
- `updated_at`: 更新时间
- `deleted_at`: 删除时间（软删除）

**索引**:
- `idx_status`: 状态索引
- `idx_sort`: 排序索引

### 11. 帖子表 (posts)

**功能**: 存储社区帖子信息

**字段说明**:
- `id`: 帖子ID（主键）
- `user_id`: 用户ID（外键）
- `category_id`: 分类ID（外键）
- `title`: 标题
- `content`: 内容
- `like_count`: 点赞数
- `comment_count`: 评论数
- `view_count`: 浏览量
- `is_hot`: 是否热门（0-否, 1-是）
- `status`: 状态（0-待审核, 1-已发布, 2-已删除）
- `created_at`: 创建时间
- `updated_at`: 更新时间
- `deleted_at`: 删除时间（软删除）

**索引**:
- `idx_user_id`: 用户ID索引
- `idx_category_id`: 分类ID索引
- `idx_status`: 状态索引
- `idx_is_hot`: 热门索引
- `idx_created_at`: 创建时间索引

**外键**:
- `fk_posts_user`: 关联用户表（级联删除）
- `fk_posts_category`: 关联帖子分类表

### 12. 帖子图片表 (post_images)

**功能**: 存储帖子图片信息

**字段说明**:
- `id`: 图片ID（主键）
- `post_id`: 帖子ID（外键）
- `image_url`: 图片URL
- `sort`: 排序值（越小越靠前）
- `created_at`: 创建时间

**索引**:
- `idx_post_id`: 帖子ID索引
- `idx_sort`: 排序索引

**外键**:
- `fk_post_images_post`: 关联帖子表（级联删除）

### 13. 评论表 (comments)

**功能**: 存储评论信息（支持多级回复）

**字段说明**:
- `id`: 评论ID（主键）
- `post_id`: 帖子ID（外键）
- `user_id`: 用户ID（外键）
- `parent_id`: 父评论ID（回复评论时使用）
- `content`: 评论内容
- `like_count`: 点赞数
- `status`: 状态（0-待审核, 1-已发布, 2-已删除）
- `created_at`: 创建时间
- `updated_at`: 更新时间
- `deleted_at`: 删除时间（软删除）

**索引**:
- `idx_post_id`: 帖子ID索引
- `idx_user_id`: 用户ID索引
- `idx_parent_id`: 父评论ID索引
- `idx_created_at`: 创建时间索引

**外键**:
- `fk_comments_post`: 关联帖子表（级联删除）
- `fk_comments_user`: 关联用户表（级联删除）
- `fk_comments_parent`: 关联评论表（级联删除，实现多级回复）

### 14. 点赞表 (likes)

**功能**: 存储点赞记录（支持帖子和评论）

**字段说明**:
- `id`: 点赞ID（主键）
- `user_id`: 用户ID（外键）
- `target_type`: 目标类型（post-帖子, comment-评论）
- `target_id`: 目标ID
- `created_at`: 创建时间

**索引**:
- `uk_user_target`: 用户ID、目标类型、目标ID唯一索引（防止重复点赞）
- `idx_target`: 目标类型和目标ID索引
- `idx_user_id`: 用户ID索引

**外键**:
- `fk_likes_user`: 关联用户表（级联删除）

**说明**: 使用 `target_type` 和 `target_id` 实现多态关联，支持对帖子和评论的点赞。

### 15. 热点资讯表 (hotspots)

**功能**: 存储热点资讯信息

**字段说明**:
- `id`: 资讯ID（主键）
- `title`: 标题
- `description`: 简介
- `content`: 内容
- `image`: 封面图
- `view_count`: 浏览量
- `like_count`: 点赞数
- `is_hot`: 是否热门（0-否, 1-是）
- `status`: 状态（0-待发布, 1-已发布, 2-已下线）
- `sort`: 排序值（越大越靠前）
- `created_at`: 创建时间
- `updated_at`: 更新时间
- `deleted_at`: 删除时间（软删除）

**索引**:
- `idx_status`: 状态索引
- `idx_is_hot`: 热门索引
- `idx_sort`: 排序索引
- `idx_created_at`: 创建时间索引

### 16. 轮播图表 (banners)

**功能**: 存储首页轮播图信息

**字段说明**:
- `id`: 轮播图ID（主键）
- `title`: 标题
- `image`: 图片URL
- `url`: 跳转链接
- `type`: 类型（product-商品, post-帖子, hotspot-资讯, url-外部链接）
- `target_id`: 目标ID（根据type确定）
- `sort`: 排序值（越大越靠前）
- `status`: 状态（0-禁用, 1-启用）
- `start_time`: 开始时间
- `end_time`: 结束时间
- `created_at`: 创建时间
- `updated_at`: 更新时间

**索引**:
- `idx_status`: 状态索引
- `idx_sort`: 排序索引
- `idx_start_end_time`: 开始时间和结束时间索引

## 表关系图

```
users (用户)
  ├── addresses (地址) [1:N]
  ├── cart (购物车) [1:N]
  ├── orders (订单) [1:N]
  ├── posts (帖子) [1:N]
  └── comments (评论) [1:N]
  └── likes (点赞) [1:N]

product_categories (商品分类)
  └── products (商品) [1:N]

products (商品)
  ├── product_images (商品图片) [1:N]
  ├── product_params (商品参数) [1:N]
  ├── cart (购物车) [1:N]
  └── order_items (订单项) [1:N]

orders (订单)
  ├── addresses (地址) [N:1]
  └── order_items (订单项) [1:N]

post_categories (帖子分类)
  └── posts (帖子) [1:N]

posts (帖子)
  ├── post_images (帖子图片) [1:N]
  ├── comments (评论) [1:N]
  └── likes (点赞) [1:N] (通过target_type和target_id)

comments (评论)
  ├── comments (子评论) [1:N] (通过parent_id)
  └── likes (点赞) [1:N] (通过target_type和target_id)
```

## 使用说明

### 1. 创建数据库

```bash
# 登录MySQL
mysql -u root -p

# 执行SQL文件
source /path/to/schema.sql
```

### 2. 初始化数据

SQL文件中已包含初始化数据：
- 商品分类数据
- 帖子分类数据
- 测试用户数据（密码需要在后端加密）
- 轮播图数据

### 3. 注意事项

1. **密码加密**: 测试用户的密码需要在后端使用BCrypt或其他加密算法加密
2. **索引优化**: 根据实际查询场景调整索引
3. **软删除**: 使用 `deleted_at` 字段实现软删除，查询时需要过滤
4. **外键约束**: 生产环境可以考虑关闭外键约束以提高性能
5. **数据备份**: 定期备份数据库

## 扩展建议

1. **用户积分表**: 记录用户积分和积分变动记录
2. **收藏表**: 记录用户收藏的商品和帖子
3. **消息表**: 记录系统消息和用户消息
4. **订单日志表**: 记录订单状态变更日志
5. **商品评价表**: 记录用户对商品的评价
6. **优惠券表**: 记录优惠券信息
7. **物流表**: 记录订单物流信息

## 性能优化建议

1. **分库分表**: 当数据量较大时，可以考虑分库分表
2. **读写分离**: 使用主从复制实现读写分离
3. **缓存**: 对热点数据使用Redis缓存
4. **索引优化**: 根据查询场景优化索引
5. **SQL优化**: 避免N+1查询，使用批量查询
6. **分页优化**: 使用游标分页替代偏移量分页

