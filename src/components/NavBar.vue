<template>
	<view class="navbar" :style="{ paddingTop: statusBarHeight + 'px', backgroundColor: backgroundColor }">
		<view class="navbar-content" :style="{ height: navBarHeight + 'px' }">
			<view class="navbar-left" v-if="showBack" @click="goBack">
				<text class="icon-back">←</text>
			</view>
			<view class="navbar-title" :style="{ color: titleColor }">{{ title }}</view>
			<view class="navbar-right" @click="handleRightClick">
				<slot name="right">{{ rightText }}</slot>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
	title: {
		type: String,
		default: ''
	},
	showBack: {
		type: Boolean,
		default: true
	},
	backgroundColor: {
		type: String,
		default: 'rgba(255, 255, 255, 0.8)'
	},
	titleColor: {
		type: String,
		default: '#000000'
	},
	rightText: {
		type: String,
		default: ''
	}
})

const emit = defineEmits(['rightClick'])

const statusBarHeight = ref(0)
const navBarHeight = ref(44)

// 获取状态栏高度
uni.getSystemInfo({
	success: (res) => {
		statusBarHeight.value = res.statusBarHeight || 0
		// #ifdef MP-WEIXIN
		if (res.platform === 'ios') {
			navBarHeight.value = 44
		} else {
			navBarHeight.value = 48
		}
		// #endif
	}
})

const goBack = () => {
	// 获取当前页面栈
	const pages = getCurrentPages()
	
	// 如果页面栈只有一个页面（无法返回），跳转到首页
	if (pages.length === 1) {
		uni.switchTab({
			url: '/pages/index/index'
		})
	} else {
		// 否则正常返回上一页
		uni.navigateBack({
			fail: () => {
				// 如果返回失败，也跳转到首页
				uni.switchTab({
					url: '/pages/index/index'
				})
			}
		})
	}
}

const handleRightClick = () => {
	if (props.rightText) {
		emit('rightClick')
	}
}
</script>

<style lang="scss" scoped>
.navbar {
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	z-index: 999;
	background: rgba(255, 255, 255, 0.8);
	backdrop-filter: blur(20rpx) saturate(180%);
	-webkit-backdrop-filter: blur(20rpx) saturate(180%);
	border-bottom: 1rpx solid rgba(0, 0, 0, 0.05);
	
	.navbar-content {
		display: flex;
		align-items: center;
		justify-content: center;
		position: relative;
		padding: 0 40rpx;
		
		.navbar-left {
			position: absolute;
			left: 40rpx;
			width: 80rpx;
			height: 100%;
			display: flex;
			align-items: center;
			justify-content: flex-start;
			
			.icon-back {
				font-size: 48rpx;
				color: #000000;
				font-weight: 300;
				line-height: 1;
			}
		}
		
		.navbar-title {
			font-size: 36rpx;
			font-weight: 700;
			letter-spacing: -1rpx;
			color: #000000;
		}
		
		.navbar-right {
			position: absolute;
			right: 40rpx;
			font-size: 28rpx;
			font-weight: 600;
			color: #000000;
		}
	}
}
</style>