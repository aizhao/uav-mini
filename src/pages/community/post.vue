<template>
	<view class="post-container">
		<NavBar title="发布帖子" />
		<view class="post-content" :style="{ paddingTop: navBarHeight + 'px' }">
			<view class="form-section">
				<view class="input-group">
					<text class="label">标题</text>
					<input class="input" type="text" placeholder="请输入帖子标题" v-model="formData.title" maxlength="50" />
				</view>
				
				<view class="input-group">
					<text class="label">分类</text>
					<picker :range="categories" range-key="name" @change="onCategoryChange">
						<view class="picker-view">
							<text :class="{ placeholder: !formData.categoryId }">
								{{ formData.categoryId ? categories.find(c => c.id === formData.categoryId)?.name : '请选择分类' }}
							</text>
							<text class="arrow">></text>
						</view>
					</picker>
				</view>
				
				<view class="input-group">
					<text class="label">内容</text>
					<textarea 
						class="textarea" 
						placeholder="分享你的想法..." 
						v-model="formData.content" 
						maxlength="2000"
						:auto-height="true"
					></textarea>
				</view>
				
				<view class="input-group">
					<text class="label">图片（最多9张）</text>
					<view class="image-upload">
						<view class="image-item" v-for="(img, index) in formData.images" :key="index">
							<image class="uploaded-image" :src="img" mode="aspectFill"></image>
							<view class="delete-image" @click="deleteImage(index)">×</view>
						</view>
						<view class="upload-btn" v-if="formData.images.length < 9" @click="chooseImage">
							<text class="upload-icon">+</text>
							<text class="upload-text">添加图片</text>
						</view>
					</view>
				</view>
			</view>
			
			<button class="publish-btn" @click="handlePublish" :loading="loading">发布</button>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import NavBar from '../../components/NavBar.vue'
import { communityApi } from '../../utils/api.js'

const navBarHeight = ref(88)
const loading = ref(false)

const categories = ref([])

const formData = ref({
	title: '',
	categoryId: null,
	content: '',
	images: []
})

onMounted(() => {
	uni.getSystemInfo({
		success: (res) => {
			navBarHeight.value = (res.statusBarHeight || 0) + 44
		}
	})
})

const onCategoryChange = (e) => {
	formData.value.categoryId = categories.value[e.detail.value].id
}

const chooseImage = () => {
	const remaining = 9 - formData.value.images.length
	uni.chooseImage({
		count: remaining,
		success: (res) => {
			formData.value.images = [...formData.value.images, ...res.tempFilePaths]
		}
	})
}

const deleteImage = (index) => {
	formData.value.images.splice(index, 1)
}

const handlePublish = async () => {
	if (!formData.value.title) {
		uni.showToast({
			title: '请输入标题',
			icon: 'none'
		})
		return
	}
	
	if (!formData.value.categoryId) {
		uni.showToast({
			title: '请选择分类',
			icon: 'none'
		})
		return
	}
	
	if (!formData.value.content) {
		uni.showToast({
			title: '请输入内容',
			icon: 'none'
		})
		return
	}
	
	loading.value = true
	try {
		// 上传图片
		const imageUrls = []
		for (const image of formData.value.images) {
			// 这里应该上传图片到服务器，获取URL
			// 暂时使用本地路径
			imageUrls.push(image)
		}
		
		await communityApi.createPost({
			title: formData.value.title,
			categoryId: formData.value.categoryId,
			content: formData.value.content,
			images: imageUrls
		})
		
		uni.showToast({
			title: '发布成功',
			icon: 'success'
		})
		
		setTimeout(() => {
			uni.navigateBack()
		}, 1500)
	} catch (error) {
		console.error('发布失败:', error)
	} finally {
		loading.value = false
	}
}
</script>

<style lang="scss" scoped>
.post-container {
	min-height: 100vh;
	background: #f5f5f5;
	
	.post-content {
		padding: 32rpx;
		
		.form-section {
			background: #ffffff;
			border-radius: 16rpx;
			padding: 32rpx;
			margin-bottom: 32rpx;
			
			.input-group {
				margin-bottom: 32rpx;
				
				&:last-child {
					margin-bottom: 0;
				}
				
				.label {
					display: block;
					font-size: 28rpx;
					color: #333333;
					margin-bottom: 16rpx;
					font-weight: bold;
				}
				
				.input {
					width: 100%;
					height: 80rpx;
					background: #f5f5f5;
					border-radius: 12rpx;
					padding: 0 24rpx;
					font-size: 28rpx;
					color: #333333;
				}
				
				.picker-view {
					display: flex;
					justify-content: space-between;
					align-items: center;
					height: 80rpx;
					background: #f5f5f5;
					border-radius: 12rpx;
					padding: 0 24rpx;
					
					text {
						font-size: 28rpx;
						color: #333333;
						
						&.placeholder {
							color: #999999;
						}
					}
					
					.arrow {
						font-size: 32rpx;
						color: #999999;
					}
				}
				
				.textarea {
					width: 100%;
					min-height: 300rpx;
					background: #f5f5f5;
					border-radius: 12rpx;
					padding: 24rpx;
					font-size: 28rpx;
					color: #333333;
				}
				
				.image-upload {
					display: flex;
					flex-wrap: wrap;
					gap: 16rpx;
					
					.image-item {
						position: relative;
						width: 200rpx;
						height: 200rpx;
						
						.uploaded-image {
							width: 100%;
							height: 100%;
							border-radius: 12rpx;
						}
						
						.delete-image {
							position: absolute;
							top: -12rpx;
							right: -12rpx;
							width: 48rpx;
							height: 48rpx;
							background: #ff6b6b;
							border-radius: 50%;
							display: flex;
							align-items: center;
							justify-content: center;
							color: #ffffff;
							font-size: 32rpx;
							font-weight: bold;
						}
					}
					
					.upload-btn {
						width: 200rpx;
						height: 200rpx;
						background: #f5f5f5;
						border-radius: 12rpx;
						display: flex;
						flex-direction: column;
						align-items: center;
						justify-content: center;
						border: 2rpx dashed #dcdfe6;
						
						.upload-icon {
							font-size: 64rpx;
							color: #999999;
							margin-bottom: 8rpx;
						}
						
						.upload-text {
							font-size: 24rpx;
							color: #999999;
						}
					}
				}
			}
		}
		
		.publish-btn {
			width: 100%;
			height: 96rpx;
			background: #3c9cff;
			color: #ffffff;
			font-size: 32rpx;
			border-radius: 24rpx;
			border: none;
		}
	}
}
</style>