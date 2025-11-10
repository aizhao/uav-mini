<template>
	<view class="community-container">
		<NavBar title="社区" :show-back="false" />
		<view class="community-content" :style="{ paddingTop: navBarHeight + 'px' }">
			<!-- 内容分类 - 横向滚动 -->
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
			
			<!-- 内容列表 - Instagram风格 -->
			<scroll-view 
				class="post-list-scroll" 
				scroll-y 
				@scrolltolower="loadMore"
				refresher-enabled
				@refresherrefresh="onRefresh"
				:refresher-triggered="refreshing"
			>
				<view class="post-list">
					<view 
						class="post-card" 
						v-for="item in postList" 
						:key="item.id"
						@click="goToPostDetail(item.id)"
					>
						<!-- 用户信息 -->
						<view class="post-header">
							<view class="post-user">
								<image class="post-avatar" :src="item.userAvatar" mode="aspectFill"></image>
								<view class="post-user-info">
									<text class="post-username">{{ item.username }}</text>
									<text class="post-time">{{ item.createTime }}</text>
								</view>
							</view>
							<view class="post-category-tag" v-if="item.categoryName">
								<text>{{ item.categoryName }}</text>
							</view>
						</view>
						
						<!-- 帖子内容 -->
						<text class="post-title">{{ item.title }}</text>
						<text class="post-content">{{ item.content }}</text>
						
						<!-- 图片展示 - Instagram风格 -->
						<view class="post-images" v-if="item.images && item.images.length > 0">
							<view 
								class="image-grid" 
								:class="getImageGridClass(item.images.length)"
							>
								<image 
									class="post-image" 
									v-for="(img, imgIndex) in item.images.slice(0, 9)" 
									:key="imgIndex"
									:src="img" 
									mode="aspectFill"
									@click.stop="previewImage(img, item.images)"
								></image>
							</view>
						</view>
						
						<!-- 互动区域 -->
						<view class="post-footer">
							<view class="post-action" @click.stop="toggleLike(item)">
								<uni-icons custom-prefix="iconfont" type="icon-dianzan" size="20" :color="item.isLiked ? '#f56c6c' : '#999'"></uni-icons>
								<text class="action-text">{{ item.likeCount }}</text>
							</view>
							<view class="post-action" @click.stop="goToPostDetail(item.id)">
								<uni-icons custom-prefix="iconfont" type="icon-pinglun" size="20" ></uni-icons>
								<text class="action-text">{{ item.commentCount }}</text>
							</view>
							<view class="post-action" @click.stop="handleShare(item)">
								<uni-icons custom-prefix="iconfont" type="icon-fenxiang" size="20" ></uni-icons>
								<text class="action-text">分享</text>
							</view>
						</view>
					</view>
				</view>
				<view class="load-more" v-if="loading">
					<text>加载中...</text>
				</view>
				<view class="load-more" v-if="noMore">
					<text>没有更多内容</text>
				</view>
			</scroll-view>
			
			<!-- 发布按钮 - 悬浮按钮 -->
			<view class="publish-btn" @click="goToPublish">
				<text class="publish-icon">+</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

import Icon from '../../components/Icon.vue'
import NavBar from '../../components/NavBar.vue'
import { communityApi } from '../../utils/api.js'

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

const postList = ref([])

onMounted(() => {
	uni.getSystemInfo({
		success: (res) => {
			navBarHeight.value = (res.statusBarHeight || 0) + 44
		}
	})
	loadPosts()
})

const loadPosts = async () => {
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
		const res = await communityApi.getPostList(params)
		if (res.code === 200) {
			if (page.value === 1) {
				postList.value = res.data.list
			} else {
				postList.value = [...postList.value, ...res.data.list]
			}
			noMore.value = res.data.list.length < pageSize.value
		}
	} catch (error) {
		console.error('加载帖子失败:', error)
	} finally {
		loading.value = false
	}
}

const onRefresh = () => {
	refreshing.value = true
	page.value = 1
	loadPosts().finally(() => {
		refreshing.value = false
	})
}

const loadMore = () => {
	if (noMore.value || loading.value) return
	page.value++
	loadPosts()
}

const selectCategory = (categoryId) => {
	currentCategory.value = categoryId
	page.value = 1
	loadPosts()
}

const goToPostDetail = (id) => {
	uni.navigateTo({
		url: `/pages/community/detail?id=${id}`
	})
}

const goToPublish = () => {
	uni.navigateTo({
		url: '/pages/community/post'
	})
}

const toggleLike = async (post) => {
	try {
		if (post.isLiked) {
			await communityApi.unlikePost(post.id)
			post.isLiked = false
			post.likeCount--
		} else {
			await communityApi.likePost(post.id)
			post.isLiked = true
			post.likeCount++
		}
	} catch (error) {
		console.error('点赞失败:', error)
	}
}

const handleShare = (post) => {
	uni.showShareMenu({
		withShareTicket: true
	})
}

const previewImage = (current, urls) => {
	uni.previewImage({
		current: current,
		urls: urls
	})
}

const getImageGridClass = (count) => {
	if (count === 1) return 'grid-1'
	if (count === 2) return 'grid-2'
	if (count === 3) return 'grid-3'
	if (count === 4) return 'grid-4'
	return 'grid-multi'
}
</script>

<style lang="scss" scoped>
.community-container {
	height: 100vh;
	background: #FAFAFA;
	position: relative;
	
	.community-content {
		height: calc(100vh - var(--nav-bar-height));
		display: flex;
		flex-direction: column;
		
		// 分类滚动区
		.category-section {
			padding: 24rpx 0;
			background: #FFFFFF;
			border-bottom: 1rpx solid #F5F5F5;
			
			.category-scroll {
				white-space: nowrap;
				
				.category-list {
					display: flex;
					padding: 0 40rpx;
					gap: 16rpx;
					
					.category-item {
						padding: 16rpx 32rpx;
						background: #F5F5F5;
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
		
		// 帖子列表
		.post-list-scroll {
			flex: 1;
			
			.post-list {
				padding: 40rpx;
				display: flex;
				flex-direction: column;
				gap: 40rpx;
				
				.post-card {
					background: #FFFFFF;
					border-radius: 28rpx;
					padding: 40rpx;
					box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
					
					.post-header {
						display: flex;
						justify-content: space-between;
						align-items: center;
						margin-bottom: 32rpx;
						
						.post-user {
							display: flex;
							align-items: center;
							
							.post-avatar {
								width: 80rpx;
								height: 80rpx;
								border-radius: 40rpx;
								margin-right: 20rpx;
								border: 3rpx solid #FFFFFF;
								box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
							}
							
							.post-user-info {
								display: flex;
								flex-direction: column;
								
								.post-username {
									font-size: 28rpx;
									font-weight: 600;
									color: #000000;
									margin-bottom: 8rpx;
								}
								
								.post-time {
									font-size: 24rpx;
									color: #737373;
									font-weight: 400;
								}
							}
						}
						
						.post-category-tag {
							padding: 8rpx 20rpx;
							background: #F5F5F5;
							border-radius: 20rpx;
							
							text {
								font-size: 22rpx;
								color: #737373;
								font-weight: 500;
							}
						}
					}
					
					.post-title {
						display: block;
						font-size: 36rpx;
						font-weight: 700;
						letter-spacing: -1rpx;
						color: #000000;
						margin-bottom: 20rpx;
						line-height: 1.4;
					}
					
					.post-content {
						display: block;
						font-size: 28rpx;
						color: #525252;
						line-height: 1.6;
						margin-bottom: 24rpx;
					}
					
					.post-images {
						margin-bottom: 32rpx;
						
						.image-grid {
							display: grid;
							gap: 8rpx;
							border-radius: 20rpx;
							overflow: hidden;
							
							&.grid-1 {
								grid-template-columns: 1fr;
								.post-image {
									width: 100%;
									height: 500rpx;
								}
							}
							
							&.grid-2 {
								grid-template-columns: repeat(2, 1fr);
								.post-image {
									width: 100%;
									height: 300rpx;
								}
							}
							
							&.grid-3 {
								grid-template-columns: repeat(3, 1fr);
								.post-image {
									width: 100%;
									height: 240rpx;
								}
							}
							
							&.grid-4 {
								grid-template-columns: repeat(2, 1fr);
								.post-image {
									width: 100%;
									height: 240rpx;
								}
							}
							
							&.grid-multi {
								grid-template-columns: repeat(3, 1fr);
								.post-image {
									width: 100%;
									height: 200rpx;
								}
							}
							
							.post-image {
								border-radius: 12rpx;
								overflow: hidden;
							}
						}
					}
					
					.post-footer {
						display: flex;
						align-items: center;
						gap: 48rpx;
						padding-top: 24rpx;
						border-top: 1rpx solid #F5F5F5;
						
						.post-action {
							display: flex;
							align-items: center;
							gap: 8rpx;
							
							.action-icon {
								font-size: 36rpx;
								
								&.liked {
									animation: like-animation 0.3s ease;
								}
							}
							
							.action-text {
								font-size: 26rpx;
								color: #737373;
								font-weight: 500;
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
		
		// 发布按钮
		.publish-btn {
			position: fixed;
			right: 40rpx;
			bottom: 140rpx;
			width: 112rpx;
			height: 112rpx;
			background: linear-gradient(135deg, #FF006E 0%, #8338EC 100%);
			border-radius: 56rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			box-shadow: 0 8rpx 24rpx rgba(255, 0, 110, 0.4);
			transition: all 0.3s ease;
			
			&:active {
				transform: scale(0.95);
				box-shadow: 0 4rpx 12rpx rgba(255, 0, 110, 0.4);
			}
			
			.publish-icon {
				font-size: 64rpx;
				color: #FFFFFF;
				font-weight: 300;
				line-height: 1;
			}
		}
	}
}

@keyframes like-animation {
	0% {
		transform: scale(1);
	}
	50% {
		transform: scale(1.3);
	}
	100% {
		transform: scale(1);
	}
}
</style>