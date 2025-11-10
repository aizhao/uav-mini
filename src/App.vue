<script setup>
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app'
import { useUserStore } from './store/user'

const userStore = useUserStore()

onLaunch(() => {
	console.log('App Launch')
	// 检查登录状态
	userStore.checkLogin()
})

onShow(() => {
	console.log('App Show')
})

onHide(() => {
	console.log('App Hide')
})
</script>

<style lang="scss">
@import "@/static/iconfont.css";
/* 每个页面公共css */
@import './styles/common.scss';

/* iPhone 16 Pro 尺寸模拟 */
page {
	width: 100%;
	height: 100vh;
	background-color: #FAFAFA;
	font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
	-webkit-font-smoothing: antialiased;
	-moz-osx-font-smoothing: grayscale;
}

/* 杂志风格卡片 */
.magazine-card {
	background: #FFFFFF;
	border-radius: 28rpx;
	box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
	overflow: hidden;
}

/* 毛玻璃效果卡片 */
.glass-card {
	background: rgba(255, 255, 255, 0.8);
	backdrop-filter: blur(20rpx) saturate(180%);
	-webkit-backdrop-filter: blur(20rpx) saturate(180%);
	border: 1rpx solid rgba(255, 255, 255, 0.3);
	border-radius: 28rpx;
}

/* 安全区域适配 */
.safe-area-bottom {
	padding-bottom: constant(safe-area-inset-bottom);
	padding-bottom: env(safe-area-inset-bottom);
}

.safe-area-top {
	padding-top: constant(safe-area-inset-top);
	padding-top: env(safe-area-inset-top);
}
</style>