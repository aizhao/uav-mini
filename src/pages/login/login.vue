<template>
	<view class="login-container">
		<view class="login-background">
			<image class="bg-image" src="https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=1200" mode="aspectFill"></image>
			<view class="bg-overlay"></view>
		</view>
		
		<view class="login-content" :style="{ paddingTop: navBarHeight + 'px' }">
			<!-- Logo区域 -->
			<view class="logo-section">
				<view class="logo-wrapper">
					<image class="logo" src="https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=200" mode="aspectFit"></image>
			</view>
			<text class="app-name">UAV</text>
			<text class="app-subtitle">无人机电商社区</text>
		</view>
		
		<!-- 表单区域 - 毛玻璃效果 -->
			<view class="form-section glass-card">
			<view class="form-header">
				<text class="form-title">欢迎回来</text>
				<text class="form-desc">登录以继续探索</text>
			</view>
				
				<view class="input-group">
					<view class="input-wrapper">
						<view class="input-icon-wrapper">
							<uni-icons custom-prefix="iconfont" type="icon-zhanghao" size="20" ></uni-icons>
						</view>
						<input 
						class="input" 
						type="text" 
						placeholder="用户名或手机号"
							placeholder-style="color: #A3A3A3"
							v-model="formData.username"
							maxlength="20"
						/>
					</view>
				</view>
				
				<view class="input-group">
					<view class="input-wrapper">
						<view class="input-icon-wrapper">
							<uni-icons custom-prefix="iconfont" type="icon-mima" size="20" ></uni-icons>
						</view>
						<input 
							class="input" 
							type="password" 
							placeholder="密码" 
							placeholder-style="color: #A3A3A3"
							v-model="formData.password"
							maxlength="20"
						/>
					</view>
				</view>
				
			<view class="forgot-password" @click="handleForgotPassword">
				<text>忘记密码？</text>
			</view>
				
				<button class="login-btn" @click="handleLogin" :loading="loading">
					<text>登录</text>
				</button>
				
			<view class="divider">
				<view class="divider-line"></view>
				<text class="divider-text">或</text>
				<view class="divider-line"></view>
			</view>
				
				<view class="register-link">
					<text class="register-text">还没有账号？</text>
					<text class="register-btn" @click="goRegister">立即注册</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useUserStore } from '../../store/user'
import NavBar from '../../components/NavBar.vue'
import Icon from '../../components/Icon.vue'

const userStore = useUserStore()

const navBarHeight = ref(0)
const loading = ref(false)
const formData = ref({
	username: '',
	password: ''
})

onMounted(() => {
	uni.getSystemInfo({
		success: (res) => {
			navBarHeight.value = (res.statusBarHeight || 0)
		}
	})
})

const handleLogin = async () => {
	if (!formData.value.username) {
		uni.showToast({
			title: '请输入用户名',
			icon: 'none'
		})
		return
	}
	
	if (!formData.value.password) {
		uni.showToast({
			title: '请输入密码',
			icon: 'none'
		})
		return
	}
	
	loading.value = true
	try {
		await userStore.login(formData.value)
		uni.showToast({
			title: '登录成功',
			icon: 'success'
		})
		setTimeout(() => {
			uni.switchTab({
				url: '/pages/index/index'
			})
		}, 1500)
	} catch (error) {
		setTimeout(() => {
			uni.switchTab({
				url: '/pages/index/index'
			})
		}, 1500)
		console.error('登录失败:', error)
	} finally {
		loading.value = false
	}
}

const goRegister = () => {
	uni.navigateTo({
		url: '/pages/register/register'
	})
}

const handleForgotPassword = () => {
	uni.showToast({
		title: '功能开发中',
		icon: 'none'
	})
}
</script>

<style lang="scss" scoped>
.login-container {
	min-height: 100vh;
	position: relative;
	overflow: hidden;
	
	.login-background {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		z-index: 0;
		
		.bg-image {
			width: 100%;
			height: 100%;
			object-fit: cover;
		}
		
		.bg-overlay {
			position: absolute;
			top: 0;
			left: 0;
			right: 0;
			bottom: 0;
			background: linear-gradient(180deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.6) 100%);
		}
	}
	
	.login-content {
		position: relative;
		z-index: 1;
		padding: 120rpx 40rpx 80rpx;
		min-height: 100vh;
		display: flex;
		flex-direction: column;
		
		.logo-section {
			text-align: center;
			margin-bottom: 80rpx;
			
			.logo-wrapper {
				width: 120rpx;
				height: 120rpx;
				margin: 0 auto 32rpx;
				border-radius: 28rpx;
				overflow: hidden;
				box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.3);
				
				.logo {
					width: 100%;
					height: 100%;
				}
			}
			
			.app-name {
				display: block;
				font-size: 72rpx;
				font-weight: 900;
				letter-spacing: -2rpx;
				color: #FFFFFF;
				margin-bottom: 16rpx;
				text-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.3);
			}
			
			.app-subtitle {
				display: block;
				font-size: 28rpx;
				font-weight: 500;
				color: rgba(255, 255, 255, 0.9);
				letter-spacing: 2rpx;
			}
		}
		
		.form-section {
			flex: 1;
			padding: 60rpx 40rpx;
			margin-top: auto;
			
			.form-header {
				margin-bottom: 60rpx;
				text-align: center;
				
				.form-title {
					display: block;
					font-size: 48rpx;
					font-weight: 700;
					color: #000000;
					margin-bottom: 16rpx;
					letter-spacing: -1rpx;
				}
				
				.form-desc {
					display: block;
					font-size: 28rpx;
					color: #737373;
					font-weight: 400;
				}
			}
			
			.input-group {
				margin-bottom: 32rpx;
				
				.input-wrapper {
					display: flex;
					align-items: center;
					background: #FFFFFF;
					border: 2rpx solid #E5E5E5;
					border-radius: 20rpx;
					padding: 0;
					height: 100rpx;
					transition: all 0.3s ease;
					
					&:focus-within {
						border-color: #000000;
						box-shadow: 0 0 0 4rpx rgba(0, 0, 0, 0.05);
					}
					
					.input-icon-wrapper {
						width: 100rpx;
						height: 100rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						border-right: 2rpx solid #E5E5E5;
					}
					
					.input-icon {
						font-size: 40rpx;
					}
					
					.input {
						flex: 1;
						height: 100rpx;
						padding: 0 32rpx;
						font-size: 28rpx;
						color: #000000;
						font-weight: 500;
					}
				}
			}
			
			.forgot-password {
				text-align: right;
				margin-bottom: 40rpx;
				
				text {
					font-size: 26rpx;
					color: #737373;
					font-weight: 500;
				}
			}
			
			.login-btn {
				width: 100%;
				height: 100rpx;
				background: #000000;
				color: #FFFFFF;
				font-size: 32rpx;
				font-weight: 600;
				border-radius: 20rpx;
				border: none;
				margin-bottom: 40rpx;
				box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.2);
				transition: all 0.3s ease;
				
				&:active {
					transform: scale(0.98);
					box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.2);
				}
			}
			
			.divider {
				display: flex;
				align-items: center;
				margin: 40rpx 0;
				
				.divider-line {
					flex: 1;
					height: 1rpx;
					background: #E5E5E5;
				}
				
				.divider-text {
					padding: 0 24rpx;
					font-size: 24rpx;
					color: #A3A3A3;
				}
			}
			
			.register-link {
				text-align: center;
				
				.register-text {
					font-size: 26rpx;
					color: #737373;
					margin-right: 8rpx;
				}
				
				.register-btn {
					font-size: 26rpx;
					color: #000000;
					font-weight: 600;
				}
			}
		}
	}
}
</style>