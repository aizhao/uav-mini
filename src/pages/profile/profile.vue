<template>
	<view class="profile-container">
		<NavBar title="" :show-back="false" />
		<scroll-view 
			class="profile-content" 
			:style="{ paddingTop: navBarHeight + 'px' }"
			scroll-y
		>
			<!-- 用户信息卡片 -->
			<view class="user-card" @click="goToUserInfo">
				<view class="user-background">
					<image class="bg-image" src="https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800" mode="aspectFill"></image>
					<view class="bg-overlay"></view>
				</view>
				<view class="user-info">
					<image class="user-avatar" :src="userInfo.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200'" mode="aspectFill"></image>
					<view class="user-details">
						<text class="user-name">{{ userInfo.nickname || userInfo.username || '未登录' }}</text>
						<text class="user-desc" v-if="userInfo.username">{{ userInfo.username }}</text>
						<text class="user-desc" v-else>点击登录账号</text>
					</view>
					<text class="arrow">→</text>
				</view>
			</view>
			
			<!-- 数据统计卡片 -->
			<view class="stats-section" v-if="isLogin">
				<view class="stats-card">
					<view class="stat-item">
						<text class="stat-value">0</text>
						<text class="stat-label">关注</text>
					</view>
					<view class="stat-divider"></view>
					<view class="stat-item">
						<text class="stat-value">0</text>
						<text class="stat-label">收藏</text>
					</view>
					<view class="stat-divider"></view>
					<view class="stat-item">
						<text class="stat-value">0</text>
						<text class="stat-label">足迹</text>
					</view>
				</view>
			</view>
			
			<!-- 功能菜单卡片 -->
			<view class="menu-section">
				<view class="menu-card">
					<view class="menu-item" @click="goToAddress">
						<view class="menu-icon-wrapper">
							<uni-icons custom-prefix="iconfont" type="icon-dizhiguanli" size="20" ></uni-icons>
						</view>
						<text class="menu-text">地址管理</text>
						<text class="arrow">→</text>
					</view>
					<view class="menu-divider"></view>
					<view class="menu-item" @click="goToOrders">
						<view class="menu-icon-wrapper">
							<uni-icons custom-prefix="iconfont" type="icon-dingdan" size="20" ></uni-icons>
						</view>
						<text class="menu-text">我的订单</text>
						<text class="arrow">→</text>
					</view>
					<view class="menu-divider"></view>
					<view class="menu-item" @click="goToSettings">
						<view class="menu-icon-wrapper">
							<uni-icons custom-prefix="iconfont" type="icon-shezhi" size="20" ></uni-icons>
						</view>
						<text class="menu-text">设置</text>
						<text class="arrow">→</text>
					</view>
				</view>
			</view>
			
			<!-- 退出登录/登录按钮 -->
			<view class="action-section">
				<button class="action-btn" v-if="isLogin" @click="handleLogout">退出登录</button>
				<button class="action-btn primary" v-else @click="goToLogin">立即登录</button>
			</view>
			
			<view class="bottom-spacer"></view>
		</scroll-view>
	</view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

import Icon from '../../components/Icon.vue'
import NavBar from '../../components/NavBar.vue'
import { useUserStore } from '../../store/user'

const userStore = useUserStore()
const navBarHeight = ref(88)

const userInfo = computed(() => userStore.userInfo)
const isLogin = computed(() => userStore.isLogin)

onMounted(() => {
	uni.getSystemInfo({
		success: (res) => {
			navBarHeight.value = (res.statusBarHeight || 0) + 44
		}
	})
	
	if (isLogin.value) {
		userStore.getUserInfo()
	}
})

const goToUserInfo = () => {
	if (!isLogin.value) {
		goToLogin()
		return
	}
	uni.navigateTo({
		url: '/pages/profile/info'
	})
}

const goToAddress = () => {
	if (!isLogin.value) {
		goToLogin()
		return
	}
	uni.navigateTo({
		url: '/pages/profile/address'
	})
}

const goToOrders = () => {
	if (!isLogin.value) {
		goToLogin()
		return
	}
	uni.showToast({
		title: '功能开发中',
		icon: 'none'
	})
}

const goToSettings = () => {
	uni.navigateTo({
		url: '/pages/settings/settings'
	})
}

const goToLogin = () => {
	uni.navigateTo({
		url: '/pages/login/login'
	})
}

const handleLogout = () => {
	uni.showModal({
		title: '提示',
		content: '确定要退出登录吗',
		success: (res) => {
			if (res.confirm) {
				userStore.logout()
				uni.showToast({
					title: '已退出登录',
					icon: 'success'
				})
			}
		}
	})
}
</script>

<style lang="scss" scoped>
.profile-container {
	min-height: 100vh;
	background: #FAFAFA;
	
	.profile-content {
		height: calc(100vh - var(--nav-bar-height));
		
		// 用户信息卡片
		.user-card {
			position: relative;
			margin: 40rpx;
			border-radius: 28rpx;
			overflow: hidden;
			box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.12);
			
			.user-background {
				position: absolute;
				top: 0;
				left: 0;
				right: 0;
				bottom: 0;
				
				.bg-image {
					width: 100%;
					height: 100%;
				}
				
				.bg-overlay {
					position: absolute;
					top: 0;
					left: 0;
					right: 0;
					bottom: 0;
					background: linear-gradient(135deg, rgba(255, 0, 110, 0.8) 0%, rgba(131, 56, 236, 0.8) 100%);
				}
			}
			
			.user-info {
				position: relative;
				z-index: 1;
				display: flex;
				align-items: center;
				padding: 60rpx 40rpx;
				
				.user-avatar {
					width: 120rpx;
					height: 120rpx;
					border-radius: 60rpx;
					margin-right: 24rpx;
					border: 4rpx solid rgba(255, 255, 255, 0.3);
					box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.2);
				}
				
				.user-details {
					flex: 1;
					display: flex;
					flex-direction: column;
					
					.user-name {
						font-size: 40rpx;
						font-weight: 700;
						letter-spacing: -1rpx;
						color: #FFFFFF;
						margin-bottom: 12rpx;
					}
					
					.user-desc {
						font-size: 26rpx;
						color: rgba(255, 255, 255, 0.9);
						font-weight: 400;
					}
				}
				
				.arrow {
					font-size: 32rpx;
					color: rgba(255, 255, 255, 0.9);
					font-weight: 300;
				}
			}
		}
		
		// 数据统计
		.stats-section {
			margin: 0 40rpx 40rpx;
			
			.stats-card {
				background: #FFFFFF;
				border-radius: 28rpx;
				padding: 40rpx;
				box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
				display: flex;
				align-items: center;
				justify-content: space-around;
				
				.stat-item {
					display: flex;
					flex-direction: column;
					align-items: center;
					
					.stat-value {
						font-size: 40rpx;
						font-weight: 700;
						color: #000000;
						margin-bottom: 8rpx;
					}
					
					.stat-label {
						font-size: 24rpx;
						color: #737373;
						font-weight: 400;
					}
				}
				
				.stat-divider {
					width: 1rpx;
					height: 60rpx;
					background: #F5F5F5;
				}
			}
		}
		
		// 功能菜单
		.menu-section {
			margin: 0 40rpx 40rpx;
			
			.menu-card {
				background: #FFFFFF;
				border-radius: 28rpx;
				padding: 0;
				box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
				overflow: hidden;
				
				.menu-item {
					display: flex;
					align-items: center;
					padding: 32rpx 40rpx;
					
					.menu-icon-wrapper {
						width: 80rpx;
						height: 80rpx;
						background: #F5F5F5;
						border-radius: 20rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						margin-right: 24rpx;
						
						.menu-icon {
							font-size: 40rpx;
						}
					}
					
					.menu-text {
						flex: 1;
						font-size: 28rpx;
						font-weight: 500;
						color: #000000;
					}
					
					.arrow {
						font-size: 28rpx;
						color: #A3A3A3;
						font-weight: 300;
					}
				}
				
				.menu-divider {
					height: 1rpx;
					background: #F5F5F5;
					margin: 0 40rpx;
				}
			}
		}
		
		// 操作按钮
		.action-section {
			margin: 0 40rpx;
			
			.action-btn {
				width: 100%;
				height: 96rpx;
				background: #FFFFFF;
				color: #000000;
				font-size: 32rpx;
				font-weight: 600;
				border-radius: 24rpx;
				border: 2rpx solid #E5E5E5;
				transition: all 0.3s ease;
				
				&.primary {
					background: #000000;
					color: #FFFFFF;
					border-color: #000000;
					box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.2);
				}
				
				&:active {
					transform: scale(0.98);
					opacity: 0.9;
				}
			}
		}
		
		.bottom-spacer {
			height: 40rpx;
		}
	}
}
</style>
