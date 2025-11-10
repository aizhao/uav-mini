# SpringBoot 后端接口定义文档

## 基础配置

- 基础URL: `http://localhost:8080/api`
- 认证方式: Bearer Token (JWT)
- 请求头: `Authorization: Bearer {token}`

## 统一响应格式

```json
{
  "code": 200,
  "message": "success",
  "data": {}
}
```

## 接口列表

### 1. 用户认证模块

#### 1.1 用户登录
- **接口**: `POST /auth/login`
- **请求参数**:
```json
{
  "username": "string",
  "password": "string"
}
```
- **响应数据**:
```json
{
  "code": 200,
  "message": "登录成功",
  "data": {
    "token": "string",
    "userInfo": {
      "id": 1,
      "username": "string",
      "nickname": "string",
      "avatar": "string",
      "gender": "string",
      "age": 25,
      "phone": "string",
      "email": "string"
    }
  }
}
```

#### 1.2 用户注册
- **接口**: `POST /auth/register`
- **请求参数**:
```json
{
  "username": "string",
  "password": "string",
  "phone": "string"
}
```

#### 1.3 获取用户信息
- **接口**: `GET /user/info`
- **需要认证**: 是

#### 1.4 更新用户信息
- **接口**: `PUT /user/info`
- **需要认证**: 是
- **请求参数**:
```json
{
  "nickname": "string",
  "gender": "string",
  "age": 25,
  "phone": "string",
  "email": "string"
}
```

#### 1.5 上传头像
- **接口**: `POST /user/avatar`
- **需要认证**: 是
- **请求类型**: `multipart/form-data`
- **请求参数**: `file` (图片文件)

### 2. 地址管理模块

#### 2.1 获取地址列表
- **接口**: `GET /address/list`
- **需要认证**: 是

#### 2.2 添加地址
- **接口**: `POST /address/add`
- **需要认证**: 是
- **请求参数**:
```json
{
  "name": "string",
  "phone": "string",
  "province": "string",
  "city": "string",
  "district": "string",
  "detail": "string",
  "isDefault": false
}
```

#### 2.3 更新地址
- **接口**: `PUT /address/{id}`
- **需要认证**: 是
- **请求参数**: 同添加地址

#### 2.4 删除地址
- **接口**: `DELETE /address/{id}`
- **需要认证**: 是

#### 2.5 设置默认地址
- **接口**: `PUT /address/{id}/default`
- **需要认证**: 是

### 3. 商品模块

#### 3.1 获取商品列表
- **接口**: `GET /product/list`
- **请求参数**:
  - `page`: 页码
  - `pageSize`: 每页数量
  - `categoryId`: 分类ID（可选）
  - `sort`: 排序方式（可选：hot, price, sales）

#### 3.2 获取商品详情
- **接口**: `GET /product/{id}`
- **响应数据**:
```json
{
  "code": 200,
  "data": {
    "id": 1,
    "name": "string",
    "price": "string",
    "description": "string",
    "images": ["string"],
    "params": {
      "飞行时间": "43分钟",
      "最大速度": "75 km/h"
    },
    "detailImages": ["string"],
    "model3dUrl": "string"
  }
}
```

#### 3.3 搜索商品
- **接口**: `GET /product/search`
- **请求参数**:
  - `keyword`: 搜索关键词

#### 3.4 获取商品分类
- **接口**: `GET /product/categories`

### 4. 购物车模块

#### 4.1 获取购物车列表
- **接口**: `GET /cart/list`
- **需要认证**: 是

#### 4.2 添加商品到购物车
- **接口**: `POST /cart/add`
- **需要认证**: 是
- **请求参数**:
```json
{
  "productId": 1,
  "quantity": 1
}
```

#### 4.3 更新购物车商品数量
- **接口**: `PUT /cart/{id}`
- **需要认证**: 是
- **请求参数**:
```json
{
  "quantity": 2
}
```

#### 4.4 删除购物车商品
- **接口**: `DELETE /cart/{id}`
- **需要认证**: 是

#### 4.5 清空购物车
- **接口**: `DELETE /cart/clear`
- **需要认证**: 是

### 5. 订单模块

#### 5.1 创建订单
- **接口**: `POST /order/create`
- **需要认证**: 是
- **请求参数**:
```json
{
  "addressId": 1,
  "items": [
    {
      "productId": 1,
      "quantity": 1
    }
  ]
}
```

#### 5.2 获取订单列表
- **接口**: `GET /order/list`
- **需要认证**: 是
- **请求参数**:
  - `page`: 页码
  - `pageSize`: 每页数量
  - `status`: 订单状态（可选）

#### 5.3 获取订单详情
- **接口**: `GET /order/{id}`
- **需要认证**: 是

#### 5.4 取消订单
- **接口**: `PUT /order/{id}/cancel`
- **需要认证**: 是

#### 5.5 支付订单
- **接口**: `POST /order/{id}/pay`
- **需要认证**: 是
- **请求参数**:
```json
{
  "paymentMethod": "string"
}
```

### 6. 热点资讯模块

#### 6.1 获取资讯列表
- **接口**: `GET /hotspot/list`
- **请求参数**:
  - `page`: 页码
  - `pageSize`: 每页数量

#### 6.2 获取资讯详情
- **接口**: `GET /hotspot/{id}`
- **响应数据**:
```json
{
  "code": 200,
  "data": {
    "id": 1,
    "title": "string",
    "content": "string",
    "image": "string",
    "viewCount": 1234,
    "createTime": "string"
  }
}
```

#### 6.3 获取热门资讯
- **接口**: `GET /hotspot/hot`

### 7. 社区模块

#### 7.1 获取帖子列表
- **接口**: `GET /community/posts`
- **请求参数**:
  - `page`: 页码
  - `pageSize`: 每页数量
  - `categoryId`: 分类ID（可选）
  - `sort`: 排序方式（可选：hot, latest）

#### 7.2 获取帖子详情
- **接口**: `GET /community/posts/{id}`
- **响应数据**:
```json
{
  "code": 200,
  "data": {
    "id": 1,
    "title": "string",
    "content": "string",
    "images": ["string"],
    "username": "string",
    "userAvatar": "string",
    "likeCount": 128,
    "commentCount": 45,
    "isLiked": false,
    "createTime": "string",
    "comments": []
  }
}
```

#### 7.3 发布帖子
- **接口**: `POST /community/posts`
- **需要认证**: 是
- **请求参数**:
```json
{
  "title": "string",
  "content": "string",
  "categoryId": 1,
  "images": ["string"]
}
```

#### 7.4 删除帖子
- **接口**: `DELETE /community/posts/{id}`
- **需要认证**: 是

#### 7.5 点赞帖子
- **接口**: `POST /community/posts/{id}/like`
- **需要认证**: 是

#### 7.6 取消点赞
- **接口**: `DELETE /community/posts/{id}/like`
- **需要认证**: 是

#### 7.7 评论帖子
- **接口**: `POST /community/posts/{id}/comments`
- **需要认证**: 是
- **请求参数**:
```json
{
  "content": "string"
}
```

#### 7.8 回复评论
- **接口**: `POST /community/posts/{postId}/comments/{commentId}/reply`
- **需要认证**: 是
- **请求参数**:
```json
{
  "content": "string"
}
```

#### 7.9 删除评论
- **接口**: `DELETE /community/posts/{postId}/comments/{commentId}`
- **需要认证**: 是

## SpringBoot 实现示例

### Controller 示例

```java
@RestController
@RequestMapping("/api/auth")
public class AuthController {
    
    @Autowired
    private AuthService authService;
    
    @PostMapping("/login")
    public Result login(@RequestBody LoginRequest request) {
        return authService.login(request);
    }
    
    @PostMapping("/register")
    public Result register(@RequestBody RegisterRequest request) {
        return authService.register(request);
    }
}
```

### Service 示例

```java
@Service
public class AuthService {
    
    @Autowired
    private UserMapper userMapper;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    public Result login(LoginRequest request) {
        // 验证用户名密码
        User user = userMapper.findByUsername(request.getUsername());
        if (user == null || !user.getPassword().equals(request.getPassword())) {
            return Result.error("用户名或密码错误");
        }
        
        // 生成token
        String token = jwtUtil.generateToken(user.getId());
        
        // 返回用户信息
        UserInfo userInfo = new UserInfo();
        userInfo.setId(user.getId());
        userInfo.setUsername(user.getUsername());
        // ... 其他字段
        
        Map<String, Object> data = new HashMap<>();
        data.put("token", token);
        data.put("userInfo", userInfo);
        
        return Result.success(data);
    }
}
```

### Entity 示例

```java
@Entity
@Table(name = "user")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String username;
    private String password;
    private String nickname;
    private String avatar;
    private String gender;
    private Integer age;
    private String phone;
    private String email;
    
    // getters and setters
}
```

### Result 统一响应类

```java
public class Result {
    private Integer code;
    private String message;
    private Object data;
    
    public static Result success(Object data) {
        Result result = new Result();
        result.setCode(200);
        result.setMessage("success");
        result.setData(data);
        return result;
    }
    
    public static Result error(String message) {
        Result result = new Result();
        result.setCode(400);
        result.setMessage(message);
        return result;
    }
    
    // getters and setters
}
```

## 数据库设计建议

### 用户表 (user)
- id, username, password, nickname, avatar, gender, age, phone, email, create_time, update_time

### 地址表 (address)
- id, user_id, name, phone, province, city, district, detail, is_default, create_time, update_time

### 商品表 (product)
- id, name, price, description, category_id, images, params, detail_images, model3d_url, sales, create_time, update_time

### 购物车表 (cart)
- id, user_id, product_id, quantity, create_time, update_time

### 订单表 (order)
- id, user_id, address_id, total_price, status, create_time, update_time

### 订单项表 (order_item)
- id, order_id, product_id, quantity, price, create_time

### 热点资讯表 (hotspot)
- id, title, content, image, view_count, create_time, update_time

### 帖子表 (post)
- id, user_id, category_id, title, content, images, like_count, comment_count, create_time, update_time

### 评论表 (comment)
- id, post_id, user_id, content, parent_id, create_time, update_time

## 注意事项

1. 所有需要认证的接口都需要在请求头中携带 token
2. token 过期时间为 7 天
3. 图片上传需要限制文件大小和类型
4. 分页查询需要返回总数和列表
5. 需要处理跨域问题（CORS）
6. 需要添加参数校验
7. 需要添加异常处理
8. 需要添加日志记录
