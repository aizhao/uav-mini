<template>
	<view class="model3d-container">
		<NavBar title="3D模型" />
		<view class="model3d-content" :style="{ paddingTop: navBarHeight + 'px' }">
			<!-- 3D模型展示区域 -->
			<view class="model-viewer">
				<!-- 3D模型展示区域 -->
				<view class="model-placeholder">
					<text class="model-icon">🎯</text>
					<text class="model-text">3D模型展示</text>
					<text class="model-desc">拖动旋转模型 | 双指缩放</text>
				</view>
				<!-- 实际项目中可以使用web-view加载Three.js或其他3D库 -->
				<!-- 或者使用uni-app的3D组件 -->
			</view>
			
			<!-- 操作按钮 -->
			<view class="model-controls">
				<button class="control-btn" @click="resetModel">重置</button>
				<button class="control-btn" @click="rotateModel">旋转</button>
				<button class="control-btn" @click="zoomIn">放大</button>
				<button class="control-btn" @click="zoomOut">缩小</button>
			</view>
			
			<!-- 模型信息 -->
			<view class="model-info">
				<text class="model-name">{{ productName }}</text>
				<text class="model-desc">360°全方位查看产品细节</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import NavBar from '../../components/NavBar.vue'

const navBarHeight = ref(88)
const productId = ref('')
const productName = ref('DJI Mavic 3 Pro')
onMounted(() => {
	uni.getSystemInfo({
		success: (res) => {
			navBarHeight.value = (res.statusBarHeight || 0) + 44
		}
	})
	
	const pages = getCurrentPages()
	const currentPage = pages[pages.length - 1]
	const options = currentPage.options
	productId.value = options.id || '1'
	
	// 实际项目中在这里加载3D模型
	// 可以使用web-view加载Three.js页面
	// 或者使用uni-app的3D组件
})

const resetModel = () => {
	uni.showToast({
		title: '重置模型',
		icon: 'none'
	})
}

const rotateModel = () => {
	uni.showToast({
		title: '旋转模型',
		icon: 'none'
	})
}

const zoomIn = () => {
	uni.showToast({
		title: '放大模型',
		icon: 'none'
	})
}

const zoomOut = () => {
	uni.showToast({
		title: '缩小模型',
		icon: 'none'
	})
}
</script>

<style lang="scss" scoped>
.model3d-container {
	height: 100vh;
	background: #000000;
	
	.model3d-content {
		height: calc(100vh - var(--nav-bar-height));
		display: flex;
		flex-direction: column;
		
		.model-viewer {
			flex: 1;
			position: relative;
			background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
			display: flex;
			align-items: center;
			justify-content: center;
			
			.model-placeholder {
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				
				.model-icon {
					font-size: 120rpx;
					margin-bottom: 32rpx;
				}
				
				.model-text {
					font-size: 36rpx;
					font-weight: bold;
					color: #ffffff;
					margin-bottom: 16rpx;
				}
				
				.model-desc {
					font-size: 24rpx;
					color: rgba(255, 255, 255, 0.8);
				}
			}
		}
		
		.model-controls {
			display: flex;
			padding: 24rpx;
			gap: 16rpx;
			background: #ffffff;
			
			.control-btn {
				flex: 1;
				height: 72rpx;
				background: #ffffff;
				color: #333333;
				font-size: 26rpx;
				border-radius: 36rpx;
				border: 1rpx solid #e0e0e0;
			}
		}
		
		.model-info {
			padding: 32rpx;
			background: #ffffff;
			border-top: 1rpx solid #f0f0f0;
			
			.model-name {
				display: block;
				font-size: 32rpx;
				font-weight: bold;
				color: #333333;
				margin-bottom: 8rpx;
			}
			
			.model-desc {
				display: block;
				font-size: 26rpx;
				color: #666666;
			}
		}
	}
}
</style>