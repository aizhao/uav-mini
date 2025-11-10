<template>
	<view class="register-container">
		<view class="register-background">
			<image class="bg-image" src="https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=1200" mode="aspectFill"></image>
			<view class="bg-overlay"></view>
		</view>
		
		<NavBar title="注册" />
		<view class="register-content" :style="{ paddingTop: navBarHeight + 'px' }">
			<!-- Logo区域 -->
			<view class="logo-section">
				<text class="page-title">注册账号</text>
				<text class="page-subtitle">开启全新体验</text>
			</view>
			
			<!-- 注册表单-带验证 -->
			<view class="form-section glass-card">
				<view class="input-group">
					<view class="input-wrapper">
						<view class="input-icon-wrapper">
							<uni-icons custom-prefix="iconfont" type="icon-zhanghao" size="20" ></uni-icons>
						</view>
						<input 
							class="input" 
							type="text" 
							placeholder="用户名" 
							placeholder-style="color: #A3A3A3"
							v-model="formData.username"
							maxlength="20"
						/>
					</view>
				</view>
				
				<view class="input-group">
					<view class="input-wrapper">
						<view class="input-icon-wrapper">
							<uni-icons custom-prefix="iconfont" type="icon-shoujihao" size="20" ></uni-icons>
						</view>
						<input 
							class="input" 
							type="text" 
							placeholder="手机号" 
							placeholder-style="color: #A3A3A3"
							v-model="formData.phone"
							maxlength="11"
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
							placeholder="密码（6-20位）" 
							placeholder-style="color: #A3A3A3"
							v-model="formData.password"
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
							placeholder="确认密码" 
							placeholder-style="color: #A3A3A3"
							v-model="formData.confirmPassword"
							maxlength="20"
						/>
					</view>
				</view>
				
				<button class="register-btn" @click="handleRegister" :loading="loading">
					<text>注册</text>
				</button>
				
				<view class="divider">
					<view class="divider-line"></view>
					<text class="divider-text">或</text>
					<view class="divider-line"></view>
				</view>
				
				<view class="login-link">
					<text class="login-text">已有账号？</text>
					<text class="login-btn" @click="goLogin">去登录</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

import Icon from '../../components/Icon.vue'
import { useUserStore } from '../../store/user'
import NavBar from '../../components/NavBar.vue'

const userStore = useUserStore()

const navBarHeight = ref(0)
const loading = ref(false)
const formData = ref({
	username: '',
	phone: '',
	password: '',
	confirmPassword: ''
})

onMounted(() => {
	uni.getSystemInfo({
		success: (res) => {
			navBarHeight.value = (res.statusBarHeight || 0) + 44
		}
	})
})

const handleRegister = async () => {
	if (!formData.value.username) {
		uni.showToast({
			title: '请输入用户名',
			icon: 'none'
		})
		return
	}
	
	if (!formData.value.phone) {
		uni.showToast({
			title: '请输入手机号',
			icon: 'none'
		})
		return
	}
	
	if (!/^1[3-9]\d{9}$/.test(formData.value.phone)) {
		uni.showToast({
			title: '请输入正确的手机号',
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
	
	if (formData.value.password.length < 6) {
		uni.showToast({
			title: '密码长度不能少于6位',
			icon: 'none'
		})
		return
	}
	
	if (formData.value.password !== formData.value.confirmPassword) {
		uni.showToast({
			title: '两次密码不一致',
			icon: 'none'
		})
		return
	}
	
	loading.value = true
	try {
		await userStore.register(formData.value)
		uni.showToast({
			title: '注册成功',
			icon: 'success'
		})
		setTimeout(() => {
			uni.navigateBack()
		}, 1500)
	} catch (error) {
		console.error('注册失败:', error)
	} finally {
		loading.value = false
	}
}

const goLogin = () => {
	// 使用navigateBack可以返回登录页，如果是从登录页跳转过来的
	// 否则使用navigateTo跳转登录页
	const pages = getCurrentPages()
	if (pages.length > 1) {
		// 检查上一页是否是登录页
		const prevPage = pages[pages.length - 2]
		if (prevPage.route === 'pages/login/login') {
			uni.navigateBack()
			return
		}
	}
	
	// 如果不是从登录页过来的，使用redirectTo替换当前页
	uni.redirectTo({
		url: '/pages/login/login'
	})
}
</script>

<style lang="scss" scoped>
.register-container {
	min-height: 100vh;
	position: relative;
	overflow: hidden;
	
	.register-background {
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
	
	.register-content {
		position: relative;
		z-index: 1;
		padding: 80rpx 40rpx 80rpx;
		min-height: 100vh;
		display: flex;
		flex-direction: column;
		
		.logo-section {
			text-align: center;
			margin-bottom: 60rpx;
			
			.page-title {
				display: block;
				font-size: 56rpx;
				font-weight: 900;
				letter-spacing: -2rpx;
				color: #FFFFFF;
				margin-bottom: 16rpx;
				text-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.3);
			}
			
			.page-subtitle {
				display: block;
				font-size: 28rpx;
				font-weight: 500;
				color: rgba(255, 255, 255, 0.9);
				letter-spacing: 1rpx;
			}
		}
		
		.form-section {
			flex: 1;
			padding: 60rpx 40rpx;
			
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
			
			.register-btn {
				width: 100%;
				height: 100rpx;
				background: #000000;
				color: #FFFFFF;
				font-size: 32rpx;
				font-weight: 600;
				border-radius: 20rpx;
				border: none;
				margin-top: 16rpx;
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
			
			.login-link {
				text-align: center;
				
				.login-text {
					font-size: 26rpx;
					color: #737373;
					margin-right: 8rpx;
				}
				
				.login-btn {
					font-size: 26rpx;
					color: #000000;
					font-weight: 600;
				}
			}
		}
	}
}
</style>
