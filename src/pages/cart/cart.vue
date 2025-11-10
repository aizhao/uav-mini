<template>
	<view class="cart-container">
		<NavBar title="购物车" />
		<view class="cart-content" :style="{ paddingTop: navBarHeight + 'px' }">
			<!-- 空状态 -->
			<view v-if="cartList.length === 0" class="empty-cart">
				<view class="empty-icon-wrapper">
					<Icon type="cart" :size="80" color="#ccc"></Icon>
				</view>
				<text class="empty-title">购物车是空的</text>
				<text class="empty-desc">去选一些喜欢的商品吧</text>
				<button class="go-shopping-btn" @click="goShopping">去逛逛</button>
			</view>
			
			<!-- 购物车列表 - 卡片式 -->
			<scroll-view v-else class="cart-list-scroll" scroll-y>
				<view class="cart-list">
					<view class="cart-card" v-for="item in cartList" :key="item.id">
						<view class="cart-item">
							<view class="checkbox-wrapper" @click.stop="toggleSelect(item.id)">
								<view class="checkbox" :class="{ checked: item.selected }">
									<text v-if="item.selected" class="check-icon">✓</text>
								</view>
							</view>
							<view class="product-wrapper" @click="goToProductDetail(item.productId)">
								<image class="product-image" :src="item.productImage" mode="aspectFill"></image>
								<view class="product-info">
									<text class="product-name">{{ item.productName }}</text>
									<text class="product-price">¥{{ item.price }}</text>
									<view class="quantity-control">
										<view class="quantity-btn" @click.stop="decreaseQuantity(item.id)">
											<text class="quantity-icon">−</text>
										</view>
										<text class="quantity-value">{{ item.quantity }}</text>
										<view class="quantity-btn" @click.stop="increaseQuantity(item.id)">
											<text class="quantity-icon">+</text>
										</view>
									</view>
								</view>
							</view>
						<view class="delete-wrapper" @click.stop="deleteItem(item.id)">
							<text class="delete-icon">🗑️</text>
						</view>
						</view>
					</view>
				</view>
			</scroll-view>
		</view>
		
		<!-- 底部操作栏 - 毛玻璃效果 -->
		<view class="bottom-bar glass-card safe-area-bottom" v-if="cartList.length > 0">
			<view class="select-all" @click="toggleSelectAll">
				<view class="checkbox" :class="{ checked: isAllSelected }">
					<text v-if="isAllSelected" class="check-icon">✓</text>
				</view>
				<text class="select-all-text">全选</text>
			</view>
			<view class="total-info">
				<text class="total-label">合计</text>
				<text class="total-price">¥{{ totalPrice }}</text>
			</view>
			<button class="checkout-btn" @click="goCheckout" :disabled="selectedCount === 0">
				结算({{ selectedCount }})
			</button>
		</view>
	</view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

import Icon from '../../components/Icon.vue'
import NavBar from '../../components/NavBar.vue'
import { cartApi } from '../../utils/api.js'
import { checkLogin } from '../../utils/auth.js'

const navBarHeight = ref(88)
const cartList = ref([
	{
		id: 1,
		productId: 1,
		productName: 'DJI Mavic 3 Pro',
		productImage: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400',
		price: '13888',
		quantity: 1,
		selected: true
	},
	{
		id: 2,
		productId: 2,
		productName: 'DJI Mini 4 Pro',
		productImage: 'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=400',
		price: '4788',
		quantity: 2,
		selected: false
	}
])

const isAllSelected = computed(() => {
	return cartList.value.length > 0 && cartList.value.every(item => item.selected)
})

const selectedCount = computed(() => {
	return cartList.value.filter(item => item.selected).length
})

const totalPrice = computed(() => {
	return cartList.value
		.filter(item => item.selected)
		.reduce((total, item) => total + parseFloat(item.price) * item.quantity, 0)
		.toFixed(2)
})

onMounted(() => {
	uni.getSystemInfo({
		success: (res) => {
			navBarHeight.value = (res.statusBarHeight || 0) + 44
		}
	})
	
	// 检查登录状态
	if (!checkLogin('请先登录')) {
		return
	}
	
	loadCartList()
})

const loadCartList = async () => {
	try {
		const res = await cartApi.getCartList()
		if (res.code === 200) {
			cartList.value = res.data.map(item => ({
				...item,
				selected: false
			}))
		}
	} catch (error) {
		console.error('加载购物车失败:', error)
	}
}

const toggleSelect = (id) => {
	const item = cartList.value.find(item => item.id === id)
	if (item) {
		item.selected = !item.selected
	}
}

const toggleSelectAll = () => {
	const allSelected = isAllSelected.value
	cartList.value.forEach(item => {
		item.selected = !allSelected
	})
}

const increaseQuantity = async (id) => {
	const item = cartList.value.find(item => item.id === id)
	if (item) {
		item.quantity++
		try {
			await cartApi.updateCartItem(id, { quantity: item.quantity })
		} catch (error) {
			item.quantity--
			console.error('更新数量失败:', error)
		}
	}
}

const decreaseQuantity = async (id) => {
	const item = cartList.value.find(item => item.id === id)
	if (item && item.quantity > 1) {
		item.quantity--
		try {
			await cartApi.updateCartItem(id, { quantity: item.quantity })
		} catch (error) {
			item.quantity++
			console.error('更新数量失败:', error)
		}
	}
}

const deleteItem = async (id) => {
	uni.showModal({
		title: '提示',
		content: '确定要删除该商品吗？',
		success: async (res) => {
			if (res.confirm) {
				try {
					await cartApi.deleteCartItem(id)
					cartList.value = cartList.value.filter(item => item.id !== id)
					uni.showToast({
						title: '删除成功',
						icon: 'success'
					})
				} catch (error) {
					console.error('删除失败:', error)
				}
			}
		}
	})
}

const goShopping = () => {
	uni.switchTab({
		url: '/pages/shop/shop'
	})
}

const goToProductDetail = (id) => {
	uni.navigateTo({
		url: `/pages/product/detail?id=${id}`
	})
}

const goCheckout = () => {
	// 检查登录状态
	if (!checkLogin('请先登录后结算')) {
		return
	}
	
	const selectedItems = cartList.value.filter(item => item.selected)
	if (selectedItems.length === 0) {
		uni.showToast({
			title: '请选择要结算的商品',
			icon: 'none'
		})
		return
	}
	uni.navigateTo({
		url: '/pages/order/checkout'
	})
}
</script>

<style lang="scss" scoped>
.cart-container {
	height: 100vh;
	background: #FAFAFA;
	display: flex;
	flex-direction: column;
	
	.cart-content {
		flex: 1;
		overflow: hidden;
		
		// 空状态
		.empty-cart {
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			padding: 200rpx 40rpx;
			
			.empty-icon-wrapper {
				width: 160rpx;
				height: 160rpx;
				background: #F5F5F5;
				border-radius: 80rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				margin-bottom: 40rpx;
				
				.empty-icon {
					font-size: 80rpx;
				}
			}
			
			.empty-title {
				font-size: 36rpx;
				font-weight: 700;
				color: #000000;
				margin-bottom: 16rpx;
			}
			
			.empty-desc {
				font-size: 26rpx;
				color: #737373;
				margin-bottom: 60rpx;
			}
			
			.go-shopping-btn {
				width: 280rpx;
				height: 96rpx;
				background: #000000;
				color: #FFFFFF;
				font-size: 32rpx;
				font-weight: 600;
				border-radius: 24rpx;
				border: none;
			}
		}
		
		// 购物车列表
		.cart-list-scroll {
			height: 100%;
			
			.cart-list {
				padding: 40rpx;
				display: flex;
				flex-direction: column;
				gap: 24rpx;
				
				.cart-card {
					background: #FFFFFF;
					border-radius: 28rpx;
					box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
					overflow: hidden;
					
					.cart-item {
						display: flex;
						align-items: center;
						padding: 32rpx;
						
						.checkbox-wrapper {
							margin-right: 24rpx;
							
							.checkbox {
								width: 44rpx;
								height: 44rpx;
								border: 2rpx solid #E5E5E5;
								border-radius: 50%;
								display: flex;
								align-items: center;
								justify-content: center;
								transition: all 0.3s ease;
								
								.check-icon {
									font-size: 24rpx;
									color: #FFFFFF;
									font-weight: bold;
								}
								
								&.checked {
									background: #000000;
									border-color: #000000;
								}
							}
						}
						
						.product-wrapper {
							flex: 1;
							display: flex;
							align-items: center;
							
							.product-image {
								width: 160rpx;
								height: 160rpx;
								border-radius: 20rpx;
								margin-right: 24rpx;
							}
							
							.product-info {
								flex: 1;
								display: flex;
								flex-direction: column;
								
								.product-name {
									font-size: 28rpx;
									font-weight: 600;
									color: #000000;
									margin-bottom: 16rpx;
									overflow: hidden;
									text-overflow: ellipsis;
									display: -webkit-box;
									-webkit-line-clamp: 2;
									-webkit-box-orient: vertical;
								}
								
								.product-price {
									font-size: 32rpx;
									font-weight: 700;
									color: #FF006E;
									margin-bottom: 20rpx;
								}
								
								.quantity-control {
									display: flex;
									align-items: center;
									
									.quantity-btn {
										width: 56rpx;
										height: 56rpx;
										background: #F5F5F5;
										border-radius: 12rpx;
										display: flex;
										align-items: center;
										justify-content: center;
										transition: all 0.3s ease;
										
										&:active {
											background: #E5E5E5;
										}
										
										.quantity-icon {
											font-size: 32rpx;
											color: #000000;
											font-weight: 300;
											line-height: 1;
										}
									}
									
									.quantity-value {
										min-width: 80rpx;
										text-align: center;
										font-size: 28rpx;
										font-weight: 600;
										color: #000000;
										margin: 0 16rpx;
									}
								}
							}
						}
						
						.delete-wrapper {
							margin-left: 16rpx;
							padding: 16rpx;
							
							.delete-icon {
								font-size: 40rpx;
							}
						}
					}
				}
			}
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
		
		.select-all {
			display: flex;
			align-items: center;
			margin-right: 32rpx;
			
			.checkbox {
				width: 44rpx;
				height: 44rpx;
				border: 2rpx solid #E5E5E5;
				border-radius: 50%;
				display: flex;
				align-items: center;
				justify-content: center;
				margin-right: 16rpx;
				transition: all 0.3s ease;
				
				.check-icon {
					font-size: 24rpx;
					color: #FFFFFF;
					font-weight: bold;
				}
				
				&.checked {
					background: #000000;
					border-color: #000000;
				}
			}
			
			.select-all-text {
				font-size: 28rpx;
				font-weight: 500;
				color: #000000;
			}
		}
		
		.total-info {
			flex: 1;
			display: flex;
			flex-direction: column;
			align-items: flex-end;
			
			.total-label {
				font-size: 24rpx;
				color: #737373;
				margin-bottom: 4rpx;
			}
			
			.total-price {
				font-size: 40rpx;
				font-weight: 700;
				letter-spacing: -1rpx;
				color: #FF006E;
			}
		}
		
		.checkout-btn {
			width: 200rpx;
			height: 80rpx;
			background: #000000;
			color: #FFFFFF;
			font-size: 28rpx;
			font-weight: 600;
			border-radius: 20rpx;
			border: none;
			margin-left: 24rpx;
			transition: all 0.3s ease;
			
			&:active {
				transform: scale(0.98);
				background: #262626;
			}
			
			&[disabled] {
				background: #E5E5E5;
				color: #A3A3A3;
			}
		}
	}
}
</style>
