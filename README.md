# 无人机电商社区小程序

基于 uniapp + Vue3 开发的无人机电商社区小程序，包含商品展示、社区交流、热点资讯等功能。

## 功能特性

### 1. 用户系统
- 用户登录/注册
- 个人信息管理
- 头像上传
- 地址管理

### 2. 电商功能
- 商品列表展示
- 商品详情查看
- 3D模型展示
- 购物车管理
- 订单结算

### 3. 社区功能
- 帖子发布
- 帖子浏览
- 点赞评论
- 分类浏览

### 4. 热点资讯
- 资讯列表
- 资讯详情
- 热门资讯推荐

### 5. 设置管理
- 系统设置
- 数据同步
- 缓存管理

## 技术栈

- **框架**: uniapp
- **语言**: Vue3 + JavaScript
- **状态管理**: Pinia
- **UI组件**: uni-ui
- **后端**: SpringBoot (接口定义)

## 项目结构

```
uav-mini/
├── src/
│   ├── pages/          # 页面目录
│   │   ├── login/      # 登录页面
│   │   ├── register/   # 注册页面
│   │   ├── index/      # 首页
│   │   ├── shop/       # 商城页面
│   │   ├── product/    # 商品详情
│   │   ├── cart/       # 购物车
│   │   ├── community/  # 社区
│   │   ├── hotspot/    # 热点资讯
│   │   ├── profile/    # 个人中心
│   │   ├── settings/   # 设置
│   │   └── order/      # 订单
│   ├── components/     # 组件目录
│   │   └── NavBar.vue  # 导航栏组件
│   ├── store/          # 状态管理
│   │   └── user.js     # 用户状态
│   ├── utils/          # 工具函数
│   │   ├── request.js  # 请求封装
│   │   └── api.js      # API接口
│   ├── styles/         # 样式文件
│   │   └── common.scss # 公共样式
│   ├── App.vue         # 应用入口
│   ├── main.js         # 主入口文件
│   └── pages.json      # 页面配置
├── backend-api.md      # 后端接口定义
└── README.md           # 项目说明
```

## 安装运行

### 1. 安装依赖

```bash
npm install
```

### 2. 运行项目

```bash
# H5
npm run dev:h5

# 微信小程序
npm run dev:mp-weixin

# APP
npm run dev:app
```

### 3. 构建项目

```bash
# H5
npm run build:h5

# 微信小程序
npm run build:mp-weixin
```

## 配置说明

### 1. API 接口配置

在 `src/utils/request.js` 中修改 `BASE_URL`：

```javascript
const BASE_URL = 'http://localhost:8080/api'
```

### 2. 页面配置

在 `src/pages.json` 中配置页面路由和 tabBar。

## 后端接口

后端接口定义请参考 `backend-api.md` 文件。

后端使用 SpringBoot 框架，需要实现以下模块：
- 用户认证模块
- 地址管理模块
- 商品模块
- 购物车模块
- 订单模块
- 热点资讯模块
- 社区模块

## 注意事项

1. **静态资源**: 需要添加 tabbar 图标文件到 `src/static/tabbar/` 目录
   - home.png / home-active.png
   - shop.png / shop-active.png
   - community.png / community-active.png
   - profile.png / profile-active.png

2. **图片资源**: 当前使用的图片来自 Unsplash，生产环境需要替换为实际图片

3. **3D模型**: 3D模型展示功能需要使用 Three.js 或类似库，当前为占位实现

4. **登录状态**: 使用 Pinia 管理用户登录状态，token 存储在本地存储中

5. **接口联调**: 需要后端接口实现后才能完整测试功能

## 开发规范

1. **代码风格**: 使用 ESLint 进行代码检查
2. **组件命名**: 使用 PascalCase
3. **页面命名**: 使用 kebab-case
4. **样式规范**: 使用 SCSS，遵循 BEM 命名规范

## 功能说明

### iPhone 16 Pro 适配

项目已适配 iPhone 16 Pro 尺寸，使用圆角设计，模拟真实手机界面。

### 状态栏适配

使用自定义导航栏组件，自动适配不同设备的状态栏高度。

### 安全区域适配

底部操作栏使用 `safe-area-bottom` 类，适配 iPhone 安全区域。

## 后续开发

1. 完善 3D 模型展示功能
2. 实现支付功能
3. 添加消息推送
4. 优化性能
5. 添加单元测试
6. 完善错误处理
7. 添加加载动画
8. 优化用户体验

## 许可证

MIT License
