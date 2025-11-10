<template>
	<view class="shop-container">
		<NavBar title="商城" :show-back="false" />
		<view class="shop-content" :style="{ paddingTop: navBarHeight + 'px' }">
			<!-- 搜索栏 - 带验证 -->
			<view class="search-section">
				<view class="search-bar glass-card" @click="handleSearch">
					<uni-icons custom-prefix="iconfont" type="icon-sousuo" size="20" ></uni-icons>
					<text class="search-placeholder">搜索商品</text>
				</view>
			</view>
			
			<!-- 商品分类 - 横向滚动 -->
			<view class="category-section">
				<scroll-view class="category-scroll" scroll-x show-scrollbar="false">
					<view class="category-list">
						<view 
							class="category-item" 
							:class="{ active: currentCategory === item.id }"
							v-for="item in categories" 
							:key="item.id"
							@click="selectCategory(item.id)"
						>
							<text>{{ item.name }}</text>
						</view>
					</view>
				</scroll-view>
			</view>
			
			<!-- 商品列表 - Instagram风格 -->
			<scroll-view 
				class="product-list-scroll" 
				scroll-y 
				@scrolltolower="loadMore"
				refresher-enabled
				@refresherrefresh="onRefresh"
				:refresher-triggered="refreshing"
			>
				<view class="product-grid">
					<view 
						class="product-card" 
						v-for="item in productList" 
						:key="item.id"
						@click="goToProductDetail(item.id)"
					>
						<view class="product-image-wrapper">
							<image class="product-image" :src="item.image" mode="aspectFill"></image>
							<view class="product-badge" v-if="item.sales > 100">热销</view>
						</view>
						<view class="product-info">
							<text class="product-name">{{ item.name }}</text>
							<text class="product-desc">{{ item.description }}</text>
							<view class="product-footer">
								<text class="product-price">¥{{ item.price }}</text>
								<text class="product-sales">销量{{ item.sales }}</text>
							</view>
							<button class="add-cart-btn" @click.stop="addToCart(item)">加入购物车</button>
						</view>
					</view>
				</view>
				<view class="load-more" v-if="loading">
					<text>加载中...</text>
				</view>
				<view class="load-more" v-if="noMore">
					<text>没有更多商品</text>
				</view>
			</scroll-view>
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
const refreshing = ref(false)
const loading = ref(false)
const noMore = ref(false)
const currentCategory = ref(0)
const page = ref(1)
const pageSize = ref(10)

const categories = ref([
	{ id: 0, name: '全部' }
])

const productList = ref([])

onMounted(() => {
	uni.getSystemInfo({
		success: (res) => {
			navBarHeight.value = (res.statusBarHeight || 0) + 44
		}
	})
	loadProducts()
})

const loadProducts = async () => {
	if (loading.value) return
	loading.value = true
	try {
		const params = {
			page: page.value,
			pageSize: pageSize.value
		}
		// 只有选择了分类时才传categoryId
		if (currentCategory.value) {
			params.categoryId = currentCategory.value
		}
		const res = await productApi.getProductList(params)
		if (res.code === 200) {
			if (page.value === 1) {
				productList.value = res.data.list
			} else {
				productList.value = [...productList.value, ...res.data.list]
			}
			noMore.value = res.data.list.length < pageSize.value
		}
	} catch (error) {
		console.error('加载商品失败:', error)
	} finally {
		loading.value = false
	}
}

const onRefresh = () => {
	refreshing.value = true
	page.value = 1
	loadProducts().finally(() => {
		refreshing.value = false
	})
}

const loadMore = () => {
	if (noMore.value || loading.value) return
	page.value++
	loadProducts()
}

const selectCategory = (categoryId) => {
	currentCategory.value = categoryId
	page.value = 1
	loadProducts()
}

const handleSearch = () => {
	uni.showToast({
		title: '搜索功能开发中',
		icon: 'none'
	})
}

const goToProductDetail = (id) => {
	uni.navigateTo({
		url: `/pages/product/detail?id=${id}`
	})
}

const goTo3DModel = (id) => {
	uni.navigateTo({
		url: `/pages/product/model3d?id=${id}`
	})
}

const addToCart = async (product) => {
	// 检查登录状态
	if (!checkLogin('请先登录再加入购物车')) {
		return
	}
	
	try {
		await cartApi.addToCart({
			productId: product.id,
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
</script>

<style lang="scss" scoped>
.shop-container {
	height: 100vh;
	background: #FAFAFA;
	
	.shop-content {
		height: calc(100vh - var(--nav-bar-height));
		display: flex;
		flex-direction: column;
		
		// 搜索区域
		.search-section {
			padding: 24rpx 40rpx;
			
			.search-bar {
				display: flex;
				align-items: center;
				padding: 24rpx 32rpx;
				border-radius: 28rpx;
				background: rgba(255, 255, 255, 0.8);
				backdrop-filter: blur(20rpx) saturate(180%);
				-webkit-backdrop-filter: blur(20rpx) saturate(180%);
				border: 1rpx solid rgba(0, 0, 0, 0.05);
				box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
				
				.search-icon {
					font-size: 32rpx;
					margin-right: 16rpx;
				}
				
				.search-placeholder {
					font-size: 28rpx;
					color: #737373;
					font-weight: 400;
				}
			}
		}
		
		// 分类滚动区
		.category-section {
			padding: 0 40rpx 24rpx;
			
			.category-scroll {
				white-space: nowrap;
				
				.category-list {
					display: flex;
					gap: 16rpx;
					
					.category-item {
						padding: 16rpx 32rpx;
						background: #FFFFFF;
						border-radius: 40rpx;
						font-size: 26rpx;
						font-weight: 500;
						color: #525252;
						white-space: nowrap;
						border: 2rpx solid transparent;
						transition: all 0.3s ease;
						
						&.active {
							background: #000000;
							color: #FFFFFF;
							font-weight: 600;
							border-color: #000000;
						}
					}
				}
			}
		}
		
		// 商品列表
		.product-list-scroll {
			flex: 1;
			
			.product-grid {
				display: grid;
				grid-template-columns: repeat(2, 1fr);
				gap: 24rpx;
				padding: 0 40rpx 40rpx;
				
				.product-card {
					background: #FFFFFF;
					border-radius: 28rpx;
					overflow: hidden;
					box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
					transition: all 0.3s ease;
					
					&:active {
						transform: scale(0.98);
						box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.08);
					}
					
					.product-image-wrapper {
						position: relative;
						width: 100%;
						height: 320rpx;
						overflow: hidden;
						
						.product-image {
							width: 100%;
							height: 100%;
						}
						
						.product-badge {
							position: absolute;
							top: 16rpx;
							right: 16rpx;
							padding: 8rpx 16rpx;
							background: #FF006E;
							color: #FFFFFF;
							font-size: 20rpx;
							font-weight: 600;
							border-radius: 20rpx;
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
						
						.product-desc {
							display: block;
							font-size: 24rpx;
							color: #737373;
							margin-bottom: 20rpx;
							overflow: hidden;
							text-overflow: ellipsis;
							display: -webkit-box;
							-webkit-line-clamp: 2;
							-webkit-box-orient: vertical;
							line-height: 1.5;
						}
						
						.product-footer {
							display: flex;
							justify-content: space-between;
							align-items: center;
							margin-bottom: 20rpx;
							
							.product-price {
								font-size: 32rpx;
								font-weight: 700;
								color: #FF006E;
								letter-spacing: -0.5rpx;
							}
							
							.product-sales {
								font-size: 22rpx;
								color: #A3A3A3;
								font-weight: 400;
							}
						}
						
						.add-cart-btn {
							width: 100%;
							height: 72rpx;
							background: #000000;
							color: #FFFFFF;
							font-size: 26rpx;
							font-weight: 600;
							border-radius: 20rpx;
							border: none;
							transition: all 0.3s ease;
							
							&:active {
								background: #262626;
								transform: scale(0.98);
							}
						}
					}
				}
			}
			
			.load-more {
				text-align: center;
				padding: 40rpx;
				font-size: 26rpx;
				color: #A3A3A3;
			}
		}
	}
}
</style>