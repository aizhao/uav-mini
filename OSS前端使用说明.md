# 前端图片上传使用说明

## 1. UniApp 小程序使用方法

### 1.1 导入上传工具
```javascript
import { uploadSingleImage, uploadMultipleImages, uploadImage, deleteImage, previewImage } from '@/utils/upload.js'
```

### 1.2 上传单张图片示例

#### 场景：上传用户头像
```vue
<template>
  <view class="avatar-upload">
    <image 
      v-if="avatar" 
      :src="avatar" 
      class="avatar"
      @click="handleUploadAvatar"
    />
    <view v-else class="upload-placeholder" @click="handleUploadAvatar">
      <text>点击上传头像</text>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { uploadSingleImage } from '@/utils/upload.js'

const avatar = ref('')

const handleUploadAvatar = async () => {
  try {
    const url = await uploadSingleImage('avatar')
    avatar.value = url
    console.log('上传成功:', url)
  } catch (error) {
    console.error('上传失败:', error)
  }
}
</script>
```

### 1.3 上传多张图片示例

#### 场景：发布帖子时上传图片
```vue
<template>
  <view class="post-form">
    <textarea v-model="content" placeholder="分享你的想法..."></textarea>
    
    <view class="image-list">
      <view 
        v-for="(img, index) in images" 
        :key="index"
        class="image-item"
      >
        <image :src="img" mode="aspectFill" />
        <view class="delete-btn" @click="removeImage(index)">×</view>
      </view>
      
      <view 
        v-if="images.length < 9"
        class="upload-btn"
        @click="handleUploadImages"
      >
        <text>+</text>
      </view>
    </view>
    
    <button @click="submitPost">发布</button>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { uploadMultipleImages } from '@/utils/upload.js'

const content = ref('')
const images = ref([])

const handleUploadImages = async () => {
  const maxCount = 9 - images.value.length
  
  try {
    const urls = await uploadMultipleImages(maxCount, 'post')
    images.value = [...images.value, ...urls]
  } catch (error) {
    console.error('上传失败:', error)
  }
}

const removeImage = (index) => {
  images.value.splice(index, 1)
}

const submitPost = () => {
  // 提交帖子，包含 content 和 images
  console.log('发布帖子:', { content: content.value, images: images.value })
}
</script>
```

### 1.4 预览图片
```javascript
import { previewImage } from '@/utils/upload.js'

// 点击图片预览
const handlePreview = (currentUrl, allUrls) => {
  previewImage(currentUrl, allUrls)
}
```

### 1.5 删除图片
```javascript
import { deleteImage } from '@/utils/upload.js'

const handleDelete = async (url) => {
  try {
    await deleteImage(url)
    console.log('删除成功')
  } catch (error) {
    console.error('删除失败:', error)
  }
}
```

## 2. Vue3 管理后台使用方法

### 2.1 使用封装的 ImageUpload 组件

#### 上传单张图片
```vue
<template>
  <el-form :model="form">
    <el-form-item label="商品主图">
      <ImageUpload
        v-model="form.image"
        type="product"
        :limit="1"
      />
    </el-form-item>
  </el-form>
</template>

<script setup>
import { ref } from 'vue'
import ImageUpload from '@/components/ImageUpload.vue'

const form = ref({
  image: ''
})
</script>
```

#### 上传多张图片
```vue
<template>
  <el-form :model="form">
    <el-form-item label="商品图片">
      <ImageUpload
        v-model="form.images"
        type="product"
        :limit="5"
        :multiple="true"
      />
    </el-form-item>
  </el-form>
</template>

<script setup>
import { ref } from 'vue'
import ImageUpload from '@/components/ImageUpload.vue'

const form = ref({
  images: []
})
</script>
```

### 2.2 使用 Element Plus Upload 组件

```vue
<template>
  <el-upload
    action="/api/upload/image"
    :headers="{ Authorization: `Bearer ${token}` }"
    :data="{ type: 'product' }"
    :on-success="handleSuccess"
    :before-upload="beforeUpload"
    list-type="picture-card"
  >
    <el-icon><Plus /></el-icon>
  </el-upload>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'

const token = localStorage.getItem('admin_token')

const handleSuccess = (response) => {
  if (response.code === 200) {
    ElMessage.success('上传成功')
    console.log('图片URL:', response.data.url)
  }
}

const beforeUpload = (file) => {
  const isImage = file.type.startsWith('image/')
  const isLt10M = file.size / 1024 / 1024 < 10
  
  if (!isImage) {
    ElMessage.error('只能上传图片文件!')
    return false
  }
  if (!isLt10M) {
    ElMessage.error('图片大小不能超过 10MB!')
    return false
  }
  return true
}
</script>
```

## 3. 图片类型说明

| 类型 | 说明 | 使用场景 |
|------|------|----------|
| `avatar` | 用户头像 | 个人中心、注册登录 |
| `product` | 商品图片 | 商品详情、商品列表 |
| `post` | 帖子图片 | 社区发帖、帖子详情 |
| `hotspot` | 资讯图片 | 热点资讯 |
| `common` | 通用图片 | 其他场景 |

## 4. 工具函数 API

### uploadSingleImage(type)
上传单张图片

**参数：**
- `type` (String): 图片类型，默认 'common'

**返回：**
- Promise<String>: 图片 URL

### uploadMultipleImages(count, type)
上传多张图片

**参数：**
- `count` (Number): 最多选择数量，默认 9
- `type` (String): 图片类型，默认 'common'

**返回：**
- Promise<Array>: 图片 URL 数组

### uploadImage(filePath, type)
上传指定路径的图片

**参数：**
- `filePath` (String): 本地文件路径
- `type` (String): 图片类型，默认 'common'

**返回：**
- Promise<String>: 图片 URL

### deleteImage(url)
删除服务器上的图片

**参数：**
- `url` (String): 图片 URL

**返回：**
- Promise

### previewImage(current, urls)
预览图片

**参数：**
- `current` (String): 当前显示图片的链接
- `urls` (Array): 需要预览的图片链接列表

## 5. 注意事项

1. **文件大小限制**：默认最大 10MB
2. **文件格式限制**：仅支持 jpg、jpeg、png、gif、webp
3. **登录状态**：上传头像等敏感操作需要登录
4. **错误处理**：所有上传操作都应使用 try-catch 处理错误
5. **加载提示**：上传过程中会自动显示加载提示

## 6. 常见问题

### 6.1 上传失败
- 检查网络连接
- 检查文件大小和格式
- 检查是否已登录（如需要）
- 查看控制台错误信息

### 6.2 图片不显示
- 检查返回的 URL 是否正确
- 检查 OSS Bucket 权限是否为"公共读"
- 检查图片 URL 是否可以直接在浏览器访问

### 6.3 跨域问题
- 确保后端已配置 CORS
- 确保 OSS 已配置 CORS 规则


## 1. UniApp 小程序使用方法

### 1.1 导入上传工具
```javascript
import { uploadSingleImage, uploadMultipleImages, uploadImage, deleteImage, previewImage } from '@/utils/upload.js'
```

### 1.2 上传单张图片示例

#### 场景：上传用户头像
```vue
<template>
  <view class="avatar-upload">
    <image 
      v-if="avatar" 
      :src="avatar" 
      class="avatar"
      @click="handleUploadAvatar"
    />
    <view v-else class="upload-placeholder" @click="handleUploadAvatar">
      <text>点击上传头像</text>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { uploadSingleImage } from '@/utils/upload.js'

const avatar = ref('')

const handleUploadAvatar = async () => {
  try {
    const url = await uploadSingleImage('avatar')
    avatar.value = url
    console.log('上传成功:', url)
  } catch (error) {
    console.error('上传失败:', error)
  }
}
</script>
```

### 1.3 上传多张图片示例

#### 场景：发布帖子时上传图片
```vue
<template>
  <view class="post-form">
    <textarea v-model="content" placeholder="分享你的想法..."></textarea>
    
    <view class="image-list">
      <view 
        v-for="(img, index) in images" 
        :key="index"
        class="image-item"
      >
        <image :src="img" mode="aspectFill" />
        <view class="delete-btn" @click="removeImage(index)">×</view>
      </view>
      
      <view 
        v-if="images.length < 9"
        class="upload-btn"
        @click="handleUploadImages"
      >
        <text>+</text>
      </view>
    </view>
    
    <button @click="submitPost">发布</button>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { uploadMultipleImages } from '@/utils/upload.js'

const content = ref('')
const images = ref([])

const handleUploadImages = async () => {
  const maxCount = 9 - images.value.length
  
  try {
    const urls = await uploadMultipleImages(maxCount, 'post')
    images.value = [...images.value, ...urls]
  } catch (error) {
    console.error('上传失败:', error)
  }
}

const removeImage = (index) => {
  images.value.splice(index, 1)
}

const submitPost = () => {
  // 提交帖子，包含 content 和 images
  console.log('发布帖子:', { content: content.value, images: images.value })
}
</script>
```

### 1.4 预览图片
```javascript
import { previewImage } from '@/utils/upload.js'

// 点击图片预览
const handlePreview = (currentUrl, allUrls) => {
  previewImage(currentUrl, allUrls)
}
```

### 1.5 删除图片
```javascript
import { deleteImage } from '@/utils/upload.js'

const handleDelete = async (url) => {
  try {
    await deleteImage(url)
    console.log('删除成功')
  } catch (error) {
    console.error('删除失败:', error)
  }
}
```

## 2. Vue3 管理后台使用方法

### 2.1 使用封装的 ImageUpload 组件

#### 上传单张图片
```vue
<template>
  <el-form :model="form">
    <el-form-item label="商品主图">
      <ImageUpload
        v-model="form.image"
        type="product"
        :limit="1"
      />
    </el-form-item>
  </el-form>
</template>

<script setup>
import { ref } from 'vue'
import ImageUpload from '@/components/ImageUpload.vue'

const form = ref({
  image: ''
})
</script>
```

#### 上传多张图片
```vue
<template>
  <el-form :model="form">
    <el-form-item label="商品图片">
      <ImageUpload
        v-model="form.images"
        type="product"
        :limit="5"
        :multiple="true"
      />
    </el-form-item>
  </el-form>
</template>

<script setup>
import { ref } from 'vue'
import ImageUpload from '@/components/ImageUpload.vue'

const form = ref({
  images: []
})
</script>
```

### 2.2 使用 Element Plus Upload 组件

```vue
<template>
  <el-upload
    action="/api/upload/image"
    :headers="{ Authorization: `Bearer ${token}` }"
    :data="{ type: 'product' }"
    :on-success="handleSuccess"
    :before-upload="beforeUpload"
    list-type="picture-card"
  >
    <el-icon><Plus /></el-icon>
  </el-upload>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'

const token = localStorage.getItem('admin_token')

const handleSuccess = (response) => {
  if (response.code === 200) {
    ElMessage.success('上传成功')
    console.log('图片URL:', response.data.url)
  }
}

const beforeUpload = (file) => {
  const isImage = file.type.startsWith('image/')
  const isLt10M = file.size / 1024 / 1024 < 10
  
  if (!isImage) {
    ElMessage.error('只能上传图片文件!')
    return false
  }
  if (!isLt10M) {
    ElMessage.error('图片大小不能超过 10MB!')
    return false
  }
  return true
}
</script>
```

## 3. 图片类型说明

| 类型 | 说明 | 使用场景 |
|------|------|----------|
| `avatar` | 用户头像 | 个人中心、注册登录 |
| `product` | 商品图片 | 商品详情、商品列表 |
| `post` | 帖子图片 | 社区发帖、帖子详情 |
| `hotspot` | 资讯图片 | 热点资讯 |
| `common` | 通用图片 | 其他场景 |

## 4. 工具函数 API

### uploadSingleImage(type)
上传单张图片

**参数：**
- `type` (String): 图片类型，默认 'common'

**返回：**
- Promise<String>: 图片 URL

### uploadMultipleImages(count, type)
上传多张图片

**参数：**
- `count` (Number): 最多选择数量，默认 9
- `type` (String): 图片类型，默认 'common'

**返回：**
- Promise<Array>: 图片 URL 数组

### uploadImage(filePath, type)
上传指定路径的图片

**参数：**
- `filePath` (String): 本地文件路径
- `type` (String): 图片类型，默认 'common'

**返回：**
- Promise<String>: 图片 URL

### deleteImage(url)
删除服务器上的图片

**参数：**
- `url` (String): 图片 URL

**返回：**
- Promise

### previewImage(current, urls)
预览图片

**参数：**
- `current` (String): 当前显示图片的链接
- `urls` (Array): 需要预览的图片链接列表

## 5. 注意事项

1. **文件大小限制**：默认最大 10MB
2. **文件格式限制**：仅支持 jpg、jpeg、png、gif、webp
3. **登录状态**：上传头像等敏感操作需要登录
4. **错误处理**：所有上传操作都应使用 try-catch 处理错误
5. **加载提示**：上传过程中会自动显示加载提示

## 6. 常见问题

### 6.1 上传失败
- 检查网络连接
- 检查文件大小和格式
- 检查是否已登录（如需要）
- 查看控制台错误信息

### 6.2 图片不显示
- 检查返回的 URL 是否正确
- 检查 OSS Bucket 权限是否为"公共读"
- 检查图片 URL 是否可以直接在浏览器访问

### 6.3 跨域问题
- 确保后端已配置 CORS
- 确保 OSS 已配置 CORS 规则


## 1. UniApp 小程序使用方法

### 1.1 导入上传工具
```javascript
import { uploadSingleImage, uploadMultipleImages, uploadImage, deleteImage, previewImage } from '@/utils/upload.js'
```

### 1.2 上传单张图片示例

#### 场景：上传用户头像
```vue
<template>
  <view class="avatar-upload">
    <image 
      v-if="avatar" 
      :src="avatar" 
      class="avatar"
      @click="handleUploadAvatar"
    />
    <view v-else class="upload-placeholder" @click="handleUploadAvatar">
      <text>点击上传头像</text>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { uploadSingleImage } from '@/utils/upload.js'

const avatar = ref('')

const handleUploadAvatar = async () => {
  try {
    const url = await uploadSingleImage('avatar')
    avatar.value = url
    console.log('上传成功:', url)
  } catch (error) {
    console.error('上传失败:', error)
  }
}
</script>
```

### 1.3 上传多张图片示例

#### 场景：发布帖子时上传图片
```vue
<template>
  <view class="post-form">
    <textarea v-model="content" placeholder="分享你的想法..."></textarea>
    
    <view class="image-list">
      <view 
        v-for="(img, index) in images" 
        :key="index"
        class="image-item"
      >
        <image :src="img" mode="aspectFill" />
        <view class="delete-btn" @click="removeImage(index)">×</view>
      </view>
      
      <view 
        v-if="images.length < 9"
        class="upload-btn"
        @click="handleUploadImages"
      >
        <text>+</text>
      </view>
    </view>
    
    <button @click="submitPost">发布</button>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { uploadMultipleImages } from '@/utils/upload.js'

const content = ref('')
const images = ref([])

const handleUploadImages = async () => {
  const maxCount = 9 - images.value.length
  
  try {
    const urls = await uploadMultipleImages(maxCount, 'post')
    images.value = [...images.value, ...urls]
  } catch (error) {
    console.error('上传失败:', error)
  }
}

const removeImage = (index) => {
  images.value.splice(index, 1)
}

const submitPost = () => {
  // 提交帖子，包含 content 和 images
  console.log('发布帖子:', { content: content.value, images: images.value })
}
</script>
```

### 1.4 预览图片
```javascript
import { previewImage } from '@/utils/upload.js'

// 点击图片预览
const handlePreview = (currentUrl, allUrls) => {
  previewImage(currentUrl, allUrls)
}
```

### 1.5 删除图片
```javascript
import { deleteImage } from '@/utils/upload.js'

const handleDelete = async (url) => {
  try {
    await deleteImage(url)
    console.log('删除成功')
  } catch (error) {
    console.error('删除失败:', error)
  }
}
```

## 2. Vue3 管理后台使用方法

### 2.1 使用封装的 ImageUpload 组件

#### 上传单张图片
```vue
<template>
  <el-form :model="form">
    <el-form-item label="商品主图">
      <ImageUpload
        v-model="form.image"
        type="product"
        :limit="1"
      />
    </el-form-item>
  </el-form>
</template>

<script setup>
import { ref } from 'vue'
import ImageUpload from '@/components/ImageUpload.vue'

const form = ref({
  image: ''
})
</script>
```

#### 上传多张图片
```vue
<template>
  <el-form :model="form">
    <el-form-item label="商品图片">
      <ImageUpload
        v-model="form.images"
        type="product"
        :limit="5"
        :multiple="true"
      />
    </el-form-item>
  </el-form>
</template>

<script setup>
import { ref } from 'vue'
import ImageUpload from '@/components/ImageUpload.vue'

const form = ref({
  images: []
})
</script>
```

### 2.2 使用 Element Plus Upload 组件

```vue
<template>
  <el-upload
    action="/api/upload/image"
    :headers="{ Authorization: `Bearer ${token}` }"
    :data="{ type: 'product' }"
    :on-success="handleSuccess"
    :before-upload="beforeUpload"
    list-type="picture-card"
  >
    <el-icon><Plus /></el-icon>
  </el-upload>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'

const token = localStorage.getItem('admin_token')

const handleSuccess = (response) => {
  if (response.code === 200) {
    ElMessage.success('上传成功')
    console.log('图片URL:', response.data.url)
  }
}

const beforeUpload = (file) => {
  const isImage = file.type.startsWith('image/')
  const isLt10M = file.size / 1024 / 1024 < 10
  
  if (!isImage) {
    ElMessage.error('只能上传图片文件!')
    return false
  }
  if (!isLt10M) {
    ElMessage.error('图片大小不能超过 10MB!')
    return false
  }
  return true
}
</script>
```

## 3. 图片类型说明

| 类型 | 说明 | 使用场景 |
|------|------|----------|
| `avatar` | 用户头像 | 个人中心、注册登录 |
| `product` | 商品图片 | 商品详情、商品列表 |
| `post` | 帖子图片 | 社区发帖、帖子详情 |
| `hotspot` | 资讯图片 | 热点资讯 |
| `common` | 通用图片 | 其他场景 |

## 4. 工具函数 API

### uploadSingleImage(type)
上传单张图片

**参数：**
- `type` (String): 图片类型，默认 'common'

**返回：**
- Promise<String>: 图片 URL

### uploadMultipleImages(count, type)
上传多张图片

**参数：**
- `count` (Number): 最多选择数量，默认 9
- `type` (String): 图片类型，默认 'common'

**返回：**
- Promise<Array>: 图片 URL 数组

### uploadImage(filePath, type)
上传指定路径的图片

**参数：**
- `filePath` (String): 本地文件路径
- `type` (String): 图片类型，默认 'common'

**返回：**
- Promise<String>: 图片 URL

### deleteImage(url)
删除服务器上的图片

**参数：**
- `url` (String): 图片 URL

**返回：**
- Promise

### previewImage(current, urls)
预览图片

**参数：**
- `current` (String): 当前显示图片的链接
- `urls` (Array): 需要预览的图片链接列表

## 5. 注意事项

1. **文件大小限制**：默认最大 10MB
2. **文件格式限制**：仅支持 jpg、jpeg、png、gif、webp
3. **登录状态**：上传头像等敏感操作需要登录
4. **错误处理**：所有上传操作都应使用 try-catch 处理错误
5. **加载提示**：上传过程中会自动显示加载提示

## 6. 常见问题

### 6.1 上传失败
- 检查网络连接
- 检查文件大小和格式
- 检查是否已登录（如需要）
- 查看控制台错误信息

### 6.2 图片不显示
- 检查返回的 URL 是否正确
- 检查 OSS Bucket 权限是否为"公共读"
- 检查图片 URL 是否可以直接在浏览器访问

### 6.3 跨域问题
- 确保后端已配置 CORS
- 确保 OSS 已配置 CORS 规则

