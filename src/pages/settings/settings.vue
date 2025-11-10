<template>
	<view class="settings-container">
		<NavBar title="设置" />
		<scroll-view 
			class="settings-content" 
			:style="{ paddingTop: navBarHeight + 'px' }"
			scroll-y
		>
			<!-- 功能菜单卡片 -->
			<view class="menu-section">
				<view class="menu-card">
					<view class="menu-item" @click="handleSync">
						<view class="menu-icon-wrapper sync">
							<uni-icons custom-prefix="iconfont" type="icon-shujutongbu" size="20" ></uni-icons>
						</view>
						<text class="menu-text">数据同步</text>
						<text class="arrow">→</text>
					</view>
					<view class="menu-divider"></view>
					<view class="menu-item" @click="handleCache">
						<view class="menu-icon-wrapper cache">
							<uni-icons custom-prefix="iconfont" type="icon-qinglihuancun" size="20" ></uni-icons>
						</view>
						<view class="menu-content">
							<text class="menu-text">清理缓存</text>
							<text class="menu-desc">{{ cacheSize }}</text>
						</view>
						<text class="arrow">→</text>
					</view>
					<view class="menu-divider"></view>
					<view class="menu-item">
						<view class="menu-icon-wrapper notification">
							<uni-icons custom-prefix="iconfont" type="icon-xiaoxitongzhi" size="20" ></uni-icons>
						</view>
						<text class="menu-text">消息通知</text>
						<switch :checked="notificationEnabled" @change="onNotificationChange" color="#000000" />
					</view>
				</view>
			</view>
			
			<!-- 其他设置 -->
			<view class="menu-section">
				<view class="menu-card">
					<view class="menu-item" @click="handleAbout">
						<view class="menu-icon-wrapper info">
							<uni-icons custom-prefix="iconfont" type="icon-guanyuwomen1" size="20" ></uni-icons>
						</view>
						<text class="menu-text">关于我们</text>
						<text class="arrow">→</text>
					</view>
					<view class="menu-divider"></view>
					<view class="menu-item" @click="handleFeedback">
						<view class="menu-icon-wrapper feedback">
							<uni-icons custom-prefix="iconfont" type="icon-fankui" size="20" ></uni-icons>
						</view>
						<text class="menu-text">意见反馈</text>
						<text class="arrow">→</text>
					</view>
				</view>
			</view>
			
			<!-- 版本信息 -->
			<view class="version-section">
				<text class="version-text">版本 v1.0.0</text>
			</view>
			
			<view class="bottom-spacer"></view>
		</scroll-view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

import Icon from '../../components/Icon.vue'
import NavBar from '../../components/NavBar.vue'

const navBarHeight = ref(88)
const cacheSize = ref('12.5MB')
const notificationEnabled = ref(true)

onMounted(() => {
	uni.getSystemInfo({
		success: (res) => {
			navBarHeight.value = (res.statusBarHeight || 0) + 44
		}
	})
})

const handleSync = () => {
	uni.showLoading({
		title: '同步中...'
	})
	setTimeout(() => {
		uni.hideLoading()
		uni.showToast({
			title: '同步成功',
			icon: 'success'
		})
	}, 1500)
}

const handleCache = () => {
	uni.showModal({
		title: '清理缓存',
		content: '确定要清理缓存吗？',
		success: (res) => {
			if (res.confirm) {
				uni.showLoading({
					title: '清理中..'
				})
				setTimeout(() => {
					uni.hideLoading()
					cacheSize.value = '0MB'
					uni.showToast({
						title: '清理成功',
						icon: 'success'
					})
				}, 1000)
			}
		}
	})
}

const onNotificationChange = (e) => {
	notificationEnabled.value = e.detail.value
	uni.showToast({
		title: e.detail.value ? '已开启通知' : '已关闭通知',
		icon: 'none'
	})
}

const handleAbout = () => {
	uni.showModal({
		title: '关于我们',
		content: '购物车应用 v1.0.0\n\n一款专注于购物体验的应用',
		showCancel: false,
		confirmText: '知道了'
	})
}

const handleFeedback = () => {
	uni.showToast({
		title: '反馈功能开发中',
		icon: 'none'
	})
}
</script>

<style lang="scss" scoped>
.settings-container {
	min-height: 100vh;
	background: #FAFAFA;
	
	.settings-content {
		height: calc(100vh - var(--nav-bar-height));
		
		.menu-section {
			margin: 40rpx;
			margin-bottom: 0;
			
			&:first-child {
				margin-top: 40rpx;
			}
			
			.menu-card {
				background: #FFFFFF;
				border-radius: 28rpx;
				box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
				overflow: hidden;
				
				.menu-item {
					display: flex;
					align-items: center;
					padding: 32rpx 40rpx;
					
					.menu-icon-wrapper {
						width: 80rpx;
						height: 80rpx;
						border-radius: 20rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						margin-right: 24rpx;
						
						.menu-icon {
							font-size: 40rpx;
						}
						
						&.sync {
							background: linear-gradient(135deg, #3A86FF 0%, #8338EC 100%);
						}
						
						&.cache {
							background: linear-gradient(135deg, #FB5607 0%, #FF006E 100%);
						}
						
						&.notification {
							background: linear-gradient(135deg, #06FFA5 0%, #3A86FF 100%);
						}
						
						&.info {
							background: linear-gradient(135deg, #8338EC 0%, #FF006E 100%);
						}
						
						&.feedback {
							background: linear-gradient(135deg, #FF006E 0%, #FB5607 100%);
						}
					}
					
					.menu-content {
						flex: 1;
						display: flex;
						flex-direction: column;
						
						.menu-text {
							font-size: 28rpx;
							font-weight: 500;
							color: #000000;
							margin-bottom: 4rpx;
						}
						
						.menu-desc {
							font-size: 24rpx;
							color: #737373;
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
		
		// �汾¥Ϣ
		.version-section {
			margin: 60rpx 0;
			text-align: center;
			
			.version-text {
				font-size: 24rpx;
				color: #A3A3A3;
				font-weight: 400;
			}
		}
		
		.bottom-spacer {
			height: 40rpx;
		}
	}
}
</style>
