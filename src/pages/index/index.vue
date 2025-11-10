<template>
	<view class="home-container">
		<NavBar title="" :show-back="false" />
		<scroll-view 
			class="home-content" 
			:style="{ paddingTop: navBarHeight + 'px' }"
			scroll-y 
			@scrolltolower="loadMore"
			refresher-enabled
			@refresherrefresh="onRefresh"
			:refresher-triggered="refreshing"
		>
		<!-- 顶部标题 -->
		<view class="header-section">
			<text class="main-title">UAV</text>
			<text class="subtitle">探索无人机科技世界</text>
		</view>
		
		<!-- 轮播图 - 大尺寸杂志风 -->
			<view class="banner-section">
				<swiper class="banner-swiper" :indicator-dots="true" :autoplay="true" :interval="4000" :duration="600" circular indicator-color="rgba(255,255,255,0.5)" indicator-active-color="#FFFFFF">
					<swiper-item v-for="(item, index) in banners" :key="index" @click="handleBannerClick(item)">
						<view class="banner-item">
							<image class="banner-image" :src="item.image" mode="aspectFill"></image>
							<view class="banner-overlay"></view>
						</view>
					</swiper-item>
				</swiper>
			</view>
			
		<!-- 功能区 - 卡片式网格 -->
		<view class="function-section">
			<view class="function-grid">
				<view class="function-card" @click="goToShop">
					<view class="function-icon-wrapper shop">
						<uni-icons custom-prefix="iconfont" type="icon-shangcheng" size="30"></uni-icons>
					</view>
					<text class="function-text">商城</text>
				</view>
				<view class="function-card" @click="goToHotspot">
					<view class="function-icon-wrapper hotspot">
						<uni-icons custom-prefix="iconfont" type="icon-redian" size="30"></uni-icons>
					</view>
					<text class="function-text">热点</text>
				</view>
				<view class="function-card" @click="goToCommunity">
					<view class="function-icon-wrapper community">
						<uni-icons custom-prefix="iconfont" type="icon-shequ" size="30"></uni-icons>
					</view>
					<text class="function-text">社区</text>
				</view>
				<view class="function-card" @click="goToCart">
					<view class="function-icon-wrapper cart">
						<uni-icons custom-prefix="iconfont" type="icon-gouwuche" size="30"></uni-icons>
					</view>
					<text class="function-text">购物车</text>
				</view>
			</view>
		</view>
		
		<!-- 热门商品 - Instagram瀑布流 -->
			<view class="section">
			<view class="section-header">
				<text class="section-title">热门商品</text>
				<text class="section-more" @click="goToShop">查看更多 →</text>
			</view>
				<scroll-view class="product-scroll" scroll-x show-scrollbar="false">
					<view class="product-list">
						<view 
							class="product-card" 
							v-for="(item, index) in hotProducts" 
							:key="index"
							@click="goToProductDetail(item.id)"
						>
							<view class="product-image-wrapper">
								<image class="product-image" :src="item.image" mode="aspectFill"></image>
							</view>
							<view class="product-info">
								<text class="product-name">{{ item.name }}</text>
								<text class="product-price">¥{{ item.price }}</text>
							</view>
						</view>
					</view>
				</scroll-view>
			</view>
			
		<!-- 社区动态 - 杂志大卡片 -->
		<view class="section">
			<view class="section-header">
				<text class="section-title">社区动态</text>
				<text class="section-more" @click="goToCommunity">查看更多 →</text>
			</view>
				<view class="post-list">
					<view 
						class="post-card" 
						v-for="(item, index) in hotPosts" 
						:key="index"
						@click="goToPostDetail(item.id)"
					>
						<view class="post-header">
							<view class="post-user">
								<image class="post-avatar" :src="item.userAvatar" mode="aspectFill"></image>
								<view class="post-user-info">
									<text class="post-username">{{ item.username }}</text>
									<text class="post-time">{{ item.createTime }}</text>
								</view>
							</view>
						</view>
						<text class="post-title">{{ item.title }}</text>
						<text class="post-content">{{ item.content }}</text>
						<view class="post-images" v-if="item.images && item.images.length > 0">
							<image 
								class="post-image" 
								v-for="(img, imgIndex) in item.images.slice(0, 3)" 
								:key="imgIndex"
								:src="img" 
								mode="aspectFill"
							></image>
						</view>
						<view class="post-footer">
							<view class="post-action">
								<uni-icons custom-prefix="iconfont" type="icon-dianzan" size="20" ></uni-icons>
								<text class="action-text">{{ item.likeCount }}</text>
							</view>
							<view class="post-action">
								<uni-icons custom-prefix="iconfont" type="icon-pinglun" size="20" ></uni-icons>
								<text class="action-text">{{ item.commentCount }}</text>
							</view>
						</view>
					</view>
				</view>
			</view>
			
		<!-- 热点资讯 - 卡片列表 -->
		<view class="section">
			<view class="section-header">
				<text class="section-title">热点资讯</text>
				<text class="section-more" @click="goToHotspot">查看更多 →</text>
			</view>
				<view class="hotspot-list">
					<view 
						class="hotspot-card" 
						v-for="(item, index) in hotspots" 
						:key="index"
						@click="goToHotspotDetail(item.id)"
					>
						<image class="hotspot-image" :src="item.image" mode="aspectFill"></image>
						<view class="hotspot-info">
							<text class="hotspot-title">{{ item.title }}</text>
							<text class="hotspot-desc">{{ item.description }}</text>
							<text class="hotspot-time">{{ item.createTime }}</text>
						</view>
					</view>
				</view>
			</view>
			
			<view class="bottom-spacer"></view>
		</scroll-view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

import Icon from '../../components/Icon.vue'
import NavBar from '../../components/NavBar.vue'
import { productApi, communityApi, hotspotApi } from '../../utils/api.js'
import { checkLogin } from '../../utils/auth.js'

const navBarHeight = ref(88)
const refreshing = ref(false)

const banners = ref([])
const hotProducts = ref([])
const hotPosts = ref([])
const hotspots = ref([])

onMounted(() => {
	uni.getSystemInfo({
		success: (res) => {
			navBarHeight.value = (res.statusBarHeight || 0) + 44
		}
	})
	loadData()
})

const loadData = async () => {
	try {
		const productRes = await productApi.getProductList({ page: 1, pageSize: 4, sort: 'hot' })
		if (productRes.code === 200) {
			hotProducts.value = productRes.data.list
		}
		
		const postRes = await communityApi.getPostList({ page: 1, pageSize: 2, sort: 'hot' })
		if (postRes.code === 200) {
			hotPosts.value = postRes.data.list
		}
		
		const hotspotRes = await hotspotApi.getHotHotspots()
		if (hotspotRes.code === 200) {
			hotspots.value = hotspotRes.data
		}
	} catch (error) {
		console.error('加载数据失败:', error)
	}
}

const onRefresh = () => {
	refreshing.value = true
	loadData().finally(() => {
		refreshing.value = false
	})
}

const loadMore = () => {
	// 加载更多逻辑
}

const handleBannerClick = (item) => {
	if (item.url) {
		uni.navigateTo({
			url: item.url
		})
	}
}

const goToShop = () => {
	uni.switchTab({
		url: '/pages/shop/shop'
	})
}

const goToHotspot = () => {
	uni.navigateTo({
		url: '/pages/hotspot/hotspot'
	})
}

const goToCommunity = () => {
	uni.switchTab({
		url: '/pages/community/community'
	})
}

const goToCart = () => {
	// 检查登录状态
	if (!checkLogin('请先登录后查看购物车')) {
		return
	}
	
	uni.navigateTo({
		url: '/pages/cart/cart'
	})
}

const goToProductDetail = (id) => {
	uni.navigateTo({
		url: `/pages/product/detail?id=${id}`
	})
}

const goToPostDetail = (id) => {
	uni.navigateTo({
		url: `/pages/community/detail?id=${id}`
	})
}

const goToHotspotDetail = (id) => {
	uni.navigateTo({
		url: `/pages/hotspot/detail?id=${id}`
	})
}
</script>

<style lang="scss" scoped>
.home-container {
	height: 100vh;
	background: #FAFAFA;
	
	.home-content {
		height: calc(100vh - var(--nav-bar-height));
		padding-bottom: 40rpx;
		
		// 顶部标题区
		.header-section {
			padding: 60rpx 40rpx 40rpx;
			text-align: center;
			
			.main-title {
				display: block;
				font-size: 72rpx;
				font-weight: 900;
				letter-spacing: -3rpx;
				color: #000000;
				margin-bottom: 16rpx;
				line-height: 1;
			}
			
			.subtitle {
				display: block;
				font-size: 28rpx;
				font-weight: 500;
				color: #737373;
				letter-spacing: 1rpx;
			}
		}
		
		// 轮播图 - 大尺寸
		.banner-section {
			margin: 0 40rpx 60rpx;
			
			.banner-swiper {
				height: 500rpx;
				border-radius: 40rpx;
				overflow: hidden;
				box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.12);
				
				.banner-item {
					position: relative;
					width: 100%;
					height: 100%;
					
					.banner-image {
						width: 100%;
						height: 100%;
					}
					
					.banner-overlay {
						position: absolute;
						bottom: 0;
						left: 0;
						right: 0;
						height: 200rpx;
						background: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.6) 100%);
					}
				}
			}
		}
		
		// 功能区 - 卡片网格
		.function-section {
			margin: 0 40rpx 80rpx;
			
			.function-grid {
				display: grid;
				grid-template-columns: repeat(4, 1fr);
				gap: 24rpx;
				
				.function-card {
					display: flex;
					flex-direction: column;
					align-items: center;
					padding: 40rpx 20rpx;
					background: #FFFFFF;
					border-radius: 28rpx;
					box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
					transition: all 0.3s ease;
					
					&:active {
						transform: scale(0.95);
						box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.08);
					}
					
					.function-icon-wrapper {
						width: 100rpx;
						height: 100rpx;
						border-radius: 24rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						margin-bottom: 24rpx;
						
						.function-icon {
							font-size: 52rpx;
						}
						
						&.shop {
							background: linear-gradient(135deg, #FF006E 0%, #8338EC 100%);
						}
						
						&.hotspot {
							background: linear-gradient(135deg, #FB5607 0%, #FF006E 100%);
						}
						
						&.community {
							background: linear-gradient(135deg, #3A86FF 0%, #8338EC 100%);
						}
						
						&.cart {
							background: linear-gradient(135deg, #06FFA5 0%, #3A86FF 100%);
						}
					}
					
					.function-text {
						font-size: 24rpx;
						font-weight: 600;
						color: #000000;
					}
				}
			}
		}
		
		// 通用区块
		.section {
			margin: 0 40rpx 80rpx;
			
			.section-header {
				display: flex;
				justify-content: space-between;
				align-items: center;
				margin-bottom: 40rpx;
				
				.section-title {
					font-size: 40rpx;
					font-weight: 700;
					letter-spacing: -1rpx;
					color: #000000;
				}
				
				.section-more {
					font-size: 26rpx;
					font-weight: 500;
					color: #737373;
				}
			}
			
			// 商品横向滚动
			.product-scroll {
				white-space: nowrap;
				
				.product-list {
					display: flex;
					gap: 24rpx;
					
					.product-card {
						width: 280rpx;
						background: #FFFFFF;
						border-radius: 28rpx;
						overflow: hidden;
						box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
						transition: all 0.3s ease;
						
						&:active {
							transform: scale(0.98);
						}
						
						.product-image-wrapper {
							width: 100%;
							height: 280rpx;
							overflow: hidden;
							
							.product-image {
								width: 100%;
								height: 100%;
							}
						}
						
						.product-info {
							padding: 24rpx;
							
							.product-name {
								display: block;
								font-size: 28rpx;
								font-weight: 600;
								color: #000000;
								margin-bottom: 12rpx;
								overflow: hidden;
								text-overflow: ellipsis;
								white-space: nowrap;
							}
							
							.product-price {
								display: block;
								font-size: 32rpx;
								font-weight: 700;
								color: #FF006E;
							}
						}
					}
				}
			}
			
			// 帖子列表
			.post-list {
				display: flex;
				flex-direction: column;
				gap: 40rpx;
				
				.post-card {
					background: #FFFFFF;
					border-radius: 28rpx;
					padding: 40rpx;
					box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
					
					.post-header {
						margin-bottom: 32rpx;
						
						.post-user {
							display: flex;
							align-items: center;
							
							.post-avatar {
								width: 80rpx;
								height: 80rpx;
								border-radius: 40rpx;
								margin-right: 20rpx;
								border: 3rpx solid #FFFFFF;
								box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
							}
							
							.post-user-info {
								display: flex;
								flex-direction: column;
								
								.post-username {
									font-size: 28rpx;
									font-weight: 600;
									color: #000000;
									margin-bottom: 8rpx;
								}
								
								.post-time {
									font-size: 24rpx;
									color: #737373;
									font-weight: 400;
								}
							}
						}
					}
					
					.post-title {
						display: block;
						font-size: 36rpx;
						font-weight: 700;
						letter-spacing: -1rpx;
						color: #000000;
						margin-bottom: 20rpx;
						line-height: 1.4;
					}
					
					.post-content {
						display: block;
						font-size: 28rpx;
						color: #525252;
						line-height: 1.6;
						margin-bottom: 24rpx;
					}
					
					.post-images {
						display: flex;
						gap: 16rpx;
						margin-bottom: 32rpx;
						
						.post-image {
							flex: 1;
							height: 240rpx;
							border-radius: 20rpx;
							overflow: hidden;
						}
					}
					
					.post-footer {
						display: flex;
						gap: 40rpx;
						padding-top: 24rpx;
						border-top: 1rpx solid #F5F5F5;
						
						.post-action {
							display: flex;
							align-items: center;
							gap: 8rpx;
							
							.action-icon {
								font-size: 32rpx;
							}
							
							.action-text {
								font-size: 26rpx;
								color: #737373;
								font-weight: 500;
							}
						}
					}
				}
			}
			
			// 热点资讯列表
			.hotspot-list {
				display: flex;
				flex-direction: column;
				gap: 32rpx;
				
				.hotspot-card {
					background: #FFFFFF;
					border-radius: 28rpx;
					overflow: hidden;
					box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
					
					.hotspot-image {
						width: 100%;
						height: 360rpx;
					}
					
					.hotspot-info {
						padding: 40rpx;
						
						.hotspot-title {
							display: block;
							font-size: 32rpx;
							font-weight: 700;
							letter-spacing: -0.5rpx;
							color: #000000;
							margin-bottom: 16rpx;
							line-height: 1.4;
						}
						
						.hotspot-desc {
							display: block;
							font-size: 26rpx;
							color: #525252;
							line-height: 1.6;
							margin-bottom: 20rpx;
						}
						
						.hotspot-time {
							display: block;
							font-size: 24rpx;
							color: #A3A3A3;
							font-weight: 400;
						}
					}
				}
			}
		}
		
		.bottom-spacer {
			height: 40rpx;
		}
	}
}
</style>