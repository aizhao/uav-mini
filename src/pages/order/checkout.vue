<template>
	<view class="checkout-container">
		<NavBar title="结算" />
		<scroll-view 
			class="checkout-content" 
			:style="{ paddingTop: navBarHeight + 'px' }"
			scroll-y
		>
			<!-- 收货地址 -->
			<view class="address-section" @click="chooseAddress">
				<view v-if="selectedAddress" class="address-info">
					<view class="address-header">
						<text class="address-name">{{ selectedAddress.name }}</text>
						<text class="address-phone">{{ selectedAddress.phone }}</text>
					</view>
					<text class="address-detail">{{ selectedAddress.province }}{{ selectedAddress.city }}{{ selectedAddress.district }}{{ selectedAddress.detail }}</text>
				</view>
				<view v-else class="no-address">
					<text class="add-address-text">+ 添加收货地址</text>
				</view>
				<text class="arrow">></text>
			</view>
			
			<!-- 商品列表 -->
			<view class="products-section">
				<view class="section-title">商品信息</view>
				<view class="product-item" v-for="item in orderItems" :key="item.id">
					<image class="product-image" :src="item.productImage" mode="aspectFill"></image>
					<view class="product-info">
						<text class="product-name">{{ item.productName }}</text>
						<text class="product-price">¥{{ item.price }}</text>
						<text class="product-quantity">x{{ item.quantity }}</text>
					</view>
				</view>
			</view>
			
			<!-- 费用明细 -->
			<view class="fee-section">
				<view class="fee-item">
					<text class="fee-label">商品总额</text>
					<text class="fee-value">¥{{ totalPrice }}</text>
				</view>
				<view class="fee-item">
					<text class="fee-label">运费</text>
					<text class="fee-value">¥{{ shippingFee }}</text>
				</view>
				<view class="fee-item total">
					<text class="fee-label">实付金额</text>
					<text class="fee-value">¥{{ finalPrice }}</text>
				</view>
			</view>
		</scroll-view>
		
		<!-- 底部支付 -->
		<view class="bottom-bar safe-area-bottom">
			<view class="total-info">
				<text class="total-label">实付款</text>
				<text class="total-price">¥{{ finalPrice }}</text>
			</view>
			<button class="pay-btn" @click="handlePay" :disabled="!selectedAddress">提交订单</button>
		</view>
	</view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import NavBar from '../../components/NavBar.vue'
import { addressApi, orderApi } from '../../utils/api.js'
import { checkLogin } from '../../utils/auth.js'

const navBarHeight = ref(88)
const selectedAddress = ref(null)
const orderItems = ref([
	{
		id: 1,
		productId: 1,
		productName: 'DJI Mavic 3 Pro',
		productImage: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400',
		price: '13888',
		quantity: 1
	}
])
const shippingFee = ref('0')

const totalPrice = computed(() => {
	return orderItems.value.reduce((total, item) => total + parseFloat(item.price) * item.quantity, 0).toFixed(2)
})

const finalPrice = computed(() => {
	return (parseFloat(totalPrice.value) + parseFloat(shippingFee.value)).toFixed(2)
})

onMounted(() => {
	uni.getSystemInfo({
		success: (res) => {
			navBarHeight.value = (res.statusBarHeight || 0) + 44
		}
	})
	
	// 检查登录状态
	if (!checkLogin('请先登录后再结算')) {
		return
	}
	
	loadDefaultAddress()
	loadOrderItems()
})

const loadDefaultAddress = async () => {
	try {
		const res = await addressApi.getAddressList()
		if (res.code === 200) {
			const defaultAddress = res.data.find(item => item.isDefault)
			if (defaultAddress) {
				selectedAddress.value = defaultAddress
			} else if (res.data.length > 0) {
				selectedAddress.value = res.data[0]
			}
		}
	} catch (error) {
		console.error('加载地址失败:', error)
	}
}

const loadOrderItems = () => {
	// 从购物车或商品详情页获取商品信息
	const pages = getCurrentPages()
	const currentPage = pages[pages.length - 1]
	const options = currentPage.options
	if (options.productId) {
		// 从商品详情页直接购买
		// 这里应该加载商品信息
	}
}

const chooseAddress = () => {
	uni.navigateTo({
		url: '/pages/profile/address'
	})
}

const handlePay = async () => {
	if (!selectedAddress.value) {
		uni.showToast({
			title: '请选择收货地址',
			icon: 'none'
		})
		return
	}
	
	try {
		const res = await orderApi.createOrder({
			addressId: selectedAddress.value.id,
			items: orderItems.value.map(item => ({
				productId: item.productId,
				quantity: item.quantity
			}))
		})
		
		if (res.code === 200) {
			uni.showToast({
				title: '订单创建成功',
				icon: 'success'
			})
			setTimeout(() => {
				uni.navigateBack()
			}, 1500)
		}
	} catch (error) {
		console.error('创建订单失败:', error)
	}
}
</script>

<style lang="scss" scoped>
.checkout-container {
	height: 100vh;
	background: #f5f5f5;
	display: flex;
	flex-direction: column;
	
	.checkout-content {
		flex: 1;
		
		.address-section {
			display: flex;
			align-items: center;
			background: #ffffff;
			padding: 32rpx;
			margin: 24rpx;
			border-radius: 16rpx;
			
			.address-info {
				flex: 1;
				
				.address-header {
					display: flex;
					align-items: center;
					margin-bottom: 16rpx;
					
					.address-name {
						font-size: 28rpx;
						font-weight: bold;
						color: #333333;
						margin-right: 24rpx;
					}
					
					.address-phone {
						font-size: 28rpx;
						color: #666666;
					}
				}
				
				.address-detail {
					font-size: 26rpx;
					color: #666666;
					line-height: 1.6;
				}
			}
			
			.no-address {
				flex: 1;
				
				.add-address-text {
					font-size: 28rpx;
					color: #3c9cff;
				}
			}
			
			.arrow {
				font-size: 32rpx;
				color: #999999;
				margin-left: 16rpx;
			}
		}
		
		.products-section {
			background: #ffffff;
			padding: 32rpx;
			margin: 24rpx;
			border-radius: 16rpx;
			margin-top: 0;
			
			.section-title {
				font-size: 28rpx;
				font-weight: bold;
				color: #333333;
				margin-bottom: 24rpx;
			}
			
			.product-item {
				display: flex;
				align-items: center;
				margin-bottom: 24rpx;
				
				&:last-child {
					margin-bottom: 0;
				}
				
				.product-image {
					width: 160rpx;
					height: 160rpx;
					border-radius: 12rpx;
					margin-right: 24rpx;
				}
				
				.product-info {
					flex: 1;
					display: flex;
					flex-direction: column;
					
					.product-name {
						font-size: 28rpx;
						color: #333333;
						margin-bottom: 16rpx;
					}
					
					.product-price {
						font-size: 28rpx;
						color: #ff6b6b;
						margin-bottom: 8rpx;
					}
					
					.product-quantity {
						font-size: 24rpx;
						color: #999999;
					}
				}
			}
		}
		
		.fee-section {
			background: #ffffff;
			padding: 32rpx;
			margin: 24rpx;
			border-radius: 16rpx;
			margin-top: 0;
			
			.fee-item {
				display: flex;
				justify-content: space-between;
				align-items: center;
				padding: 16rpx 0;
				
				&.total {
					border-top: 1rpx solid #f0f0f0;
					padding-top: 24rpx;
					margin-top: 8rpx;
					
					.fee-label {
						font-size: 32rpx;
						font-weight: bold;
					}
					
					.fee-value {
						font-size: 36rpx;
						font-weight: bold;
						color: #ff6b6b;
					}
				}
				
				.fee-label {
					font-size: 28rpx;
					color: #666666;
				}
				
				.fee-value {
					font-size: 28rpx;
					color: #333333;
				}
			}
		}
	}
	
	.bottom-bar {
		display: flex;
		align-items: center;
		padding: 24rpx;
		background: #ffffff;
		border-top: 1rpx solid #f0f0f0;
		
		.total-info {
			flex: 1;
			display: flex;
			align-items: baseline;
			
			.total-label {
				font-size: 26rpx;
				color: #666666;
				margin-right: 8rpx;
			}
			
			.total-price {
				font-size: 36rpx;
				font-weight: bold;
				color: #ff6b6b;
			}
		}
		
		.pay-btn {
			width: 240rpx;
			height: 80rpx;
			background: #3c9cff;
			color: #ffffff;
			font-size: 28rpx;
			border-radius: 40rpx;
			border: none;
			
			&[disabled] {
				background: #cccccc;
			}
		}
	}
}
</style>