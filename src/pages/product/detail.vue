<template>
	<view class="detail-container">
		<NavBar title="商品详情" />
		<scroll-view 
			class="detail-content" 
			:style="{ paddingTop: navBarHeight + 'px' }"
			scroll-y
		>
			<!-- 商品图片轮播 - 多图展示 -->
			<view class="product-image-section">
				<swiper class="product-swiper" :indicator-dots="true" :autoplay="false" circular indicator-color="rgba(255,255,255,0.5)" indicator-active-color="#FFFFFF">
					<swiper-item v-for="(img, index) in productDetail.images" :key="index">
						<image class="product-image" :src="img" mode="aspectFill" @click="previewImage(img, productDetail.images)"></image>
					</swiper-item>
				</swiper>
			</view>
			
			<!-- 3D模型展示 - 增强效果 -->
			<view class="model3d-entry glass-card" @click="goTo3DModel">
				<view class="model-icon-wrapper">
					<text class="model-icon">??</text>
				</view>
				<view class="model-info">
					<text class="model-title">3D模型展示</text>
					<text class="model-desc">360度全方位查看商品细节</text>
				</view>
				<text class="model-arrow">></text>
			</view>
			
			<!-- 商品信息 - 基本描述 -->
			<view class="product-info-section">
				<text class="product-name">{{ productDetail.name }}</text>
				<view class="price-section">
					<text class="price-label">售价</text>
					<text class="product-price">¥{{ productDetail.price }}</text>
				</view>
				<text class="product-desc">{{ productDetail.description }}</text>
			</view>
			
			<!-- 商品参数 - 表格形式 -->
			<view class="product-params-section">
				<view class="section-title">商品参数</view>
				<view class="params-list">
					<view class="param-item" v-for="(value, key) in productDetail.params" :key="key">
						<text class="param-label">{{ key }}</text>
						<text class="param-value">{{ value }}</text>
					</view>
				</view>
			</view>
			
			<!-- 商品详情 - 多图展示 -->
			<view class="product-detail-section">
				<view class="section-title">商品详情</view>
				<view class="detail-images">
					<image 
						class="detail-image" 
						v-for="(img, index) in productDetail.detailImages" 
						:key="index"
						:src="img" 
						mode="widthFix"
						@click="previewImage(img, productDetail.detailImages)"
					></image>
				</view>
			</view>
			
			<view class="bottom-spacer"></view>
		</scroll-view>
		
		<!-- 底部操作栏 - 增强效果 -->
		<view class="bottom-bar glass-card safe-area-bottom">
			<view class="bar-item" @click="goToCart">
				<uni-icons custom-prefix="iconfont" type="icon-gouwuche" size="20" ></uni-icons>
				<text class="bar-text">购物车</text>
			</view>
			<button class="add-cart-btn" @click="addToCart">加入购物车</button>
			<button class="buy-btn" @click="buyNow">立即购买</button>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

import Icon from '../../components/Icon.vue'
import NavBar from '../../components/NavBar.vue'
import { productApi, cartApi } from '../../utils/api.js'
import { checkLogin } from '../../utils/auth.js'

const navBarHeight = ref(88)
const productId = ref('')
const productDetail = ref({
	id: null,
	name: '',
	price: '0',
	description: '',
	images: [],
	params: {},
	detailImages: []
})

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
	
	loadProductDetail()
})

const loadProductDetail = async () => {
	try {
		const res = await productApi.getProductDetail(productId.value)
		if (res.code === 200) {
			productDetail.value = res.data
		}
	} catch (error) {
		console.error('加载商品详情失败:', error)
	}
}

const goTo3DModel = () => {
	uni.navigateTo({
		url: `/pages/product/model3d?id=${productId.value}`
	})
}

const addToCart = async () => {
	// 检查登录状态
	if (!checkLogin('请先登录再加入购物车')) {
		return
	}
	
	try {
		await cartApi.addToCart({
			productId: productId.value,
			quantity: 1
		})
		uni.showToast({
			title: '已加入购物车',
			icon: 'success'
		})
	} catch (error) {
		console.error('加入购物车失败:', error)
	}
}

const buyNow = () => {
	// 检查登录状态
	if (!checkLogin('请先登录再购买')) {
		return
	}
	
	uni.navigateTo({
		url: `/pages/order/checkout?productId=${productId.value}&quantity=1`
	})
}

const goToCart = () => {
	// 检查登录状态
	if (!checkLogin('请先登录查看购物车')) {
		return
	}
	
	uni.navigateTo({
		url: '/pages/cart/cart'
	})
}

const previewImage = (current, urls) => {
	uni.previewImage({
		current: current,
		urls: urls
	})
}
</script>

<style lang="scss" scoped>
.detail-container {
	height: 100vh;
	background: #FAFAFA;
	display: flex;
	flex-direction: column;
	
	.detail-content {
		flex: 1;
		
		// 商品图片区域
		.product-image-section {
			width: 100%;
			height: 750rpx;
			background: #000000;
			position: relative;
			
			.product-swiper {
				width: 100%;
				height: 100%;
				
				.product-image {
					width: 100%;
					height: 100%;
				}
			}
		}
		
		// 3D模型入口
		.model3d-entry {
			display: flex;
			align-items: center;
			padding: 32rpx 40rpx;
			margin: 40rpx;
			border-radius: 28rpx;
			background: rgba(255, 255, 255, 0.8);
			backdrop-filter: blur(20rpx) saturate(180%);
			-webkit-backdrop-filter: blur(20rpx) saturate(180%);
			border: 1rpx solid rgba(0, 0, 0, 0.05);
			box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
			
			.model-icon-wrapper {
				width: 80rpx;
				height: 80rpx;
				background: linear-gradient(135deg, #FF006E 0%, #8338EC 100%);
				border-radius: 20rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				margin-right: 24rpx;
				
				.model-icon {
					font-size: 40rpx;
				}
			}
			
			.model-info {
				flex: 1;
				display: flex;
				flex-direction: column;
				
				.model-title {
					font-size: 32rpx;
					font-weight: 600;
					color: #000000;
					margin-bottom: 8rpx;
				}
				
				.model-desc {
					font-size: 24rpx;
					color: #737373;
				}
			}
			
			.model-arrow {
				font-size: 32rpx;
				color: #737373;
				font-weight: 300;
			}
		}
		
		// 商品信息
		.product-info-section {
			background: #FFFFFF;
			padding: 60rpx 40rpx;
			margin: 0 40rpx 40rpx;
			border-radius: 28rpx;
			box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
			
			.product-name {
				display: block;
				font-size: 48rpx;
				font-weight: 700;
				letter-spacing: -2rpx;
				color: #000000;
				margin-bottom: 32rpx;
				line-height: 1.3;
			}
			
			.price-section {
				display: flex;
				align-items: baseline;
				margin-bottom: 32rpx;
				padding-bottom: 32rpx;
				border-bottom: 2rpx solid #F5F5F5;
				
				.price-label {
					font-size: 26rpx;
					color: #737373;
					margin-right: 16rpx;
					font-weight: 500;
				}
				
				.product-price {
					font-size: 56rpx;
					font-weight: 700;
					letter-spacing: -2rpx;
					color: #FF006E;
				}
			}
			
			.product-desc {
				display: block;
				font-size: 28rpx;
				color: #525252;
				line-height: 1.8;
			}
		}
		
		// 商品参数
		.product-params-section {
			background: #FFFFFF;
			padding: 40rpx;
			margin: 0 40rpx 40rpx;
			border-radius: 28rpx;
			box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
			
			.section-title {
				font-size: 36rpx;
				font-weight: 700;
				letter-spacing: -1rpx;
				color: #000000;
				margin-bottom: 32rpx;
			}
			
			.params-list {
				.param-item {
					display: flex;
					justify-content: space-between;
					align-items: center;
					padding: 24rpx 0;
					border-bottom: 1rpx solid #F5F5F5;
					
					&:last-child {
						border-bottom: none;
					}
					
					.param-label {
						font-size: 28rpx;
						color: #737373;
						font-weight: 500;
					}
					
					.param-value {
						font-size: 28rpx;
						color: #000000;
						font-weight: 600;
					}
				}
			}
		}
		
		// 商品详情
		.product-detail-section {
			background: #FFFFFF;
			padding: 40rpx;
			margin: 0 40rpx;
			border-radius: 28rpx;
			box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
			
			.section-title {
				font-size: 36rpx;
				font-weight: 700;
				letter-spacing: -1rpx;
				color: #000000;
				margin-bottom: 32rpx;
			}
			
			.detail-images {
				.detail-image {
					width: 100%;
					border-radius: 20rpx;
					margin-bottom: 24rpx;
					
					&:last-child {
						margin-bottom: 0;
					}
				}
			}
		}
		
		.bottom-spacer {
			height: 200rpx;
		}
	}
	
	// 底部操作栏
	.bottom-bar {
		position: fixed;
		left: 40rpx;
		right: 40rpx;
		bottom: 40rpx;
		display: flex;
		align-items: center;
		padding: 24rpx 32rpx;
		background: rgba(255, 255, 255, 0.9);
		backdrop-filter: blur(20rpx) saturate(180%);
		-webkit-backdrop-filter: blur(20rpx) saturate(180%);
		border: 1rpx solid rgba(0, 0, 0, 0.05);
		border-radius: 28rpx;
		box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.12);
		
		.bar-item {
			display: flex;
			flex-direction: column;
			align-items: center;
			margin-right: 32rpx;
			padding: 0 16rpx;
			
			.bar-icon {
				font-size: 40rpx;
				margin-bottom: 4rpx;
			}
			
			.bar-text {
				font-size: 20rpx;
				color: #737373;
				font-weight: 500;
			}
		}
		
		.add-cart-btn {
			flex: 1;
			height: 80rpx;
			background: #000000;
			color: #FFFFFF;
			font-size: 28rpx;
			font-weight: 600;
			border-radius: 20rpx;
			border: none;
			margin-right: 16rpx;
			transition: all 0.3s ease;
			
			&:active {
				transform: scale(0.98);
				background: #262626;
			}
		}
		
		.buy-btn {
			flex: 1;
			height: 80rpx;
			background: linear-gradient(135deg, #FF006E 0%, #8338EC 100%);
			color: #FFFFFF;
			font-size: 28rpx;
			font-weight: 600;
			border-radius: 20rpx;
			border: none;
			box-shadow: 0 4rpx 16rpx rgba(255, 0, 110, 0.3);
			transition: all 0.3s ease;
			
			&:active {
				transform: scale(0.98);
				box-shadow: 0 2rpx 8rpx rgba(255, 0, 110, 0.3);
			}
		}
	}
}
</style>