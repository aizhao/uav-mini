<template>
	<view class="detail-container">
		<NavBar title="资讯详情" />
		<scroll-view 
			class="detail-content" 
			:style="{ paddingTop: navBarHeight + 'px' }"
			scroll-y
		>
			<view class="article-section">
				<text class="article-title">{{ articleDetail.title }}</text>
				<view class="article-meta">
					<text class="meta-item">{{ articleDetail.createTime }}</text>
					<text class="meta-item">👁 {{ articleDetail.viewCount }}</text>
				</view>
				<image class="article-image" :src="articleDetail.image" mode="widthFix"></image>
				<rich-text class="article-content" :nodes="articleDetail.content"></rich-text>
			</view>
		</scroll-view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import NavBar from '../../components/NavBar.vue'
import { hotspotApi } from '../../utils/api.js'

const navBarHeight = ref(88)
const hotspotId = ref('')

const articleDetail = ref({
	id: null,
	title: '',
	image: '',
	content: '',
	createTime: '',
	viewCount: 0
})

onMounted(() => {
	uni.getSystemInfo({
		success: (res) => {
			navBarHeight.value = (res.statusBarHeight || 0) + 44
		}
	})
	
	const pages = getCurrentPages()
	const currentPage = pages[pages.length - 1]
	const options = currentPage.options
	hotspotId.value = options.id || '1'
	
	loadArticleDetail()
})

const loadArticleDetail = async () => {
	try {
		const res = await hotspotApi.getHotspotDetail(hotspotId.value)
		if (res.code === 200) {
			articleDetail.value = res.data
		}
	} catch (error) {
		console.error('加载文章详情失败:', error)
	}
}
</script>

<style lang="scss" scoped>
.detail-container {
	height: 100vh;
	background: #f5f5f5;
	
	.detail-content {
		height: calc(100vh - var(--nav-bar-height));
		
		.article-section {
			background: #ffffff;
			padding: 32rpx;
			
			.article-title {
				display: block;
				font-size: 40rpx;
				font-weight: bold;
				color: #333333;
				line-height: 1.5;
				margin-bottom: 24rpx;
			}
			
			.article-meta {
				display: flex;
				gap: 32rpx;
				margin-bottom: 32rpx;
				
				.meta-item {
					font-size: 24rpx;
					color: #999999;
				}
			}
			
			.article-image {
				width: 100%;
				border-radius: 12rpx;
				margin-bottom: 32rpx;
			}
			
			.article-content {
				font-size: 28rpx;
				color: #666666;
				line-height: 1.8;
				
				:deep(p) {
					margin-bottom: 24rpx;
				}
				
				:deep(h3) {
					font-size: 32rpx;
					font-weight: bold;
					color: #333333;
					margin: 32rpx 0 16rpx;
				}
			}
		}
	}
}
</style>
