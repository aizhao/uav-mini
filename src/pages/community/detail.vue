<template>
	<view class="detail-container">
		<NavBar title="帖子详情" />
		<scroll-view 
			class="detail-content" 
			:style="{ paddingTop: navBarHeight + 'px' }"
			scroll-y
		>
			<!-- 帖子内容 -->
			<view class="post-section">
				<view class="post-header">
					<image class="post-avatar" :src="postDetail.userAvatar" mode="aspectFill"></image>
					<view class="post-user-info">
						<text class="post-username">{{ postDetail.username }}</text>
						<text class="post-time">{{ postDetail.createTime }}</text>
					</view>
				</view>
				<text class="post-title">{{ postDetail.title }}</text>
				<text class="post-content">{{ postDetail.content }}</text>
				<view class="post-images" v-if="postDetail.images && postDetail.images.length > 0">
					<image 
						class="post-image" 
						v-for="(img, index) in postDetail.images" 
						:key="index"
						:src="img" 
						mode="aspectFill"
						@click="previewImage(img, postDetail.images)"
					></image>
				</view>
				<view class="post-footer">
					<view class="post-action" @click="toggleLike">
						<uni-icons custom-prefix="iconfont" type="icon-dianzan" size="20" :color="postDetail.isLiked ? '#f56c6c' : '#999'"></uni-icons>
						<text class="action-text">{{ postDetail.likeCount }}</text>
					</view>
					<view class="post-action">
						<uni-icons custom-prefix="iconfont" type="icon-pinglun" size="20" ></uni-icons>
						<text class="action-text">{{ postDetail.commentCount }}</text>
					</view>
				</view>
			</view>
			
			<!-- 评论列表 -->
			<view class="comments-section">
				<view class="section-title">评论 ({{ comments.length }})</view>
				<view class="comments-list">
					<view class="comment-item" v-for="item in comments" :key="item.id">
						<image class="comment-avatar" :src="item.userAvatar" mode="aspectFill"></image>
						<view class="comment-content">
							<view class="comment-header">
								<text class="comment-username">{{ item.username }}</text>
								<text class="comment-time">{{ item.createTime }}</text>
							</view>
							<text class="comment-text">{{ item.content }}</text>
							<view class="comment-actions">
								<text class="comment-action" @click="replyComment(item)">回复</text>
								<text class="comment-action" v-if="item.replyCount > 0" @click="showReplies(item)">
									{{ item.replyCount }}条回复 >
								</text>
							</view>
							<!-- 回复列表 -->
							<view class="replies-list" v-if="item.showReplies && item.replies">
								<view class="reply-item" v-for="reply in item.replies" :key="reply.id">
									<text class="reply-username">{{ reply.username }}</text>
									<text class="reply-text">{{ reply.content }}</text>
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>
		</scroll-view>
		
		<!-- 底部评论框 -->
		<view class="bottom-input safe-area-bottom">
			<input 
				class="comment-input" 
				type="text" 
				placeholder="写下你的评论..." 
				v-model="commentText"
				@focus="showInput = true"
			/>
			<button class="send-btn" @click="submitComment">发送</button>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

import Icon from '../../components/Icon.vue'
import NavBar from '../../components/NavBar.vue'
import { communityApi } from '../../utils/api.js'

const navBarHeight = ref(88)
const postId = ref('')
const showInput = ref(false)
const commentText = ref('')

const postDetail = ref({
	id: null,
	username: '',
	userAvatar: '',
	title: '',
	content: '',
	likeCount: 0,
	commentCount: 0,
	isLiked: false,
	createTime: '',
	images: []
})

const comments = ref([])

onMounted(() => {
	uni.getSystemInfo({
		success: (res) => {
			navBarHeight.value = (res.statusBarHeight || 0) + 44
		}
	})
	
	const pages = getCurrentPages()
	const currentPage = pages[pages.length - 1]
	const options = currentPage.options
	postId.value = options.id || '1'
	
	loadPostDetail()
	loadComments()
})

const loadPostDetail = async () => {
	try {
		const res = await communityApi.getPostDetail(postId.value)
		if (res.code === 200) {
			postDetail.value = res.data
		}
	} catch (error) {
		console.error('加载帖子详情失败:', error)
	}
}

const loadComments = async () => {
	try {
		const res = await communityApi.getPostDetail(postId.value)
		if (res.code === 200 && res.data.comments) {
			comments.value = res.data.comments
		}
	} catch (error) {
		console.error('加载评论失败:', error)
	}
}

const toggleLike = async () => {
	try {
		if (postDetail.value.isLiked) {
			await communityApi.unlikePost(postId.value)
			postDetail.value.isLiked = false
			postDetail.value.likeCount--
		} else {
			await communityApi.likePost(postId.value)
			postDetail.value.isLiked = true
			postDetail.value.likeCount++
		}
	} catch (error) {
		console.error('点赞失败:', error)
	}
}

const submitComment = async () => {
	if (!commentText.value.trim()) {
		uni.showToast({
			title: '请输入评论内容',
			icon: 'none'
		})
		return
	}
	
	try {
		await communityApi.commentPost(postId.value, {
			content: commentText.value
		})
		uni.showToast({
			title: '评论成功',
			icon: 'success'
		})
		commentText.value = ''
		loadComments()
		postDetail.value.commentCount++
	} catch (error) {
		console.error('评论失败:', error)
	}
}

const replyComment = (comment) => {
	commentText.value = `回复 ${comment.username}: `
	showInput.value = true
}

const showReplies = (comment) => {
	comment.showReplies = !comment.showReplies
}

const previewImage = (current, urls) => {
	uni.previewImage({
		current: current,
		urls: urls
	})
}
</script>

<style lang="scss" scoped>
.detail-container {
	height: 100vh;
	background: #f5f5f5;
	display: flex;
	flex-direction: column;
	
	.detail-content {
		flex: 1;
		
		.post-section {
			background: #ffffff;
			padding: 32rpx;
			margin-bottom: 24rpx;
			
			.post-header {
				display: flex;
				align-items: center;
				margin-bottom: 24rpx;
				
				.post-avatar {
					width: 64rpx;
					height: 64rpx;
					border-radius: 32rpx;
					margin-right: 16rpx;
				}
				
				.post-user-info {
					display: flex;
					flex-direction: column;
					
					.post-username {
						font-size: 28rpx;
						font-weight: bold;
						color: #333333;
						margin-bottom: 4rpx;
					}
					
					.post-time {
						font-size: 22rpx;
						color: #999999;
					}
				}
			}
			
			.post-title {
				display: block;
				font-size: 36rpx;
				font-weight: bold;
				color: #333333;
				margin-bottom: 24rpx;
			}
			
			.post-content {
				display: block;
				font-size: 28rpx;
				color: #666666;
				line-height: 1.8;
				margin-bottom: 24rpx;
			}
			
			.post-images {
				display: flex;
				flex-wrap: wrap;
				gap: 12rpx;
				margin-bottom: 24rpx;
				
				.post-image {
					width: calc((100% - 24rpx) / 3);
					height: 200rpx;
					border-radius: 12rpx;
				}
			}
			
			.post-footer {
				display: flex;
				align-items: center;
				padding-top: 24rpx;
				border-top: 1rpx solid #f0f0f0;
				
				.post-action {
					display: flex;
					align-items: center;
					margin-right: 48rpx;
					
					.action-icon {
						font-size: 32rpx;
						margin-right: 8rpx;
						
						&.liked {
							filter: brightness(0) saturate(100%) invert(48%) sepia(79%) saturate(2476%) hue-rotate(346deg) brightness(104%) contrast(97%);
						}
					}
					
					.action-text {
						font-size: 24rpx;
						color: #666666;
					}
				}
			}
		}
		
		.comments-section {
			background: #ffffff;
			padding: 32rpx;
			
			.section-title {
				font-size: 32rpx;
				font-weight: bold;
				color: #333333;
				margin-bottom: 24rpx;
			}
			
			.comments-list {
				.comment-item {
					display: flex;
					padding: 24rpx 0;
					border-bottom: 1rpx solid #f0f0f0;
					
					&:last-child {
						border-bottom: none;
					}
					
					.comment-avatar {
						width: 64rpx;
						height: 64rpx;
						border-radius: 32rpx;
						margin-right: 16rpx;
					}
					
					.comment-content {
						flex: 1;
						
						.comment-header {
							display: flex;
							justify-content: space-between;
							align-items: center;
							margin-bottom: 8rpx;
							
							.comment-username {
								font-size: 26rpx;
								font-weight: bold;
								color: #333333;
							}
							
							.comment-time {
								font-size: 22rpx;
								color: #999999;
							}
						}
						
						.comment-text {
							display: block;
							font-size: 26rpx;
							color: #666666;
							line-height: 1.6;
							margin-bottom: 12rpx;
						}
						
						.comment-actions {
							display: flex;
							gap: 32rpx;
							
							.comment-action {
								font-size: 24rpx;
								color: #999999;
							}
						}
						
						.replies-list {
							margin-top: 16rpx;
							padding: 16rpx;
							background: #f5f5f5;
							border-radius: 8rpx;
							
							.reply-item {
								margin-bottom: 8rpx;
								
								&:last-child {
									margin-bottom: 0;
								}
								
								.reply-username {
									font-size: 24rpx;
									color: #3c9cff;
									margin-right: 8rpx;
								}
								
								.reply-text {
									font-size: 24rpx;
									color: #666666;
								}
							}
						}
					}
				}
			}
		}
	}
	
	.bottom-input {
		display: flex;
		align-items: center;
		padding: 24rpx;
		background: #ffffff;
		border-top: 1rpx solid #f0f0f0;
		
		.comment-input {
			flex: 1;
			height: 72rpx;
			background: #f5f5f5;
			border-radius: 36rpx;
			padding: 0 24rpx;
			font-size: 26rpx;
			color: #333333;
			margin-right: 16rpx;
		}
		
		.send-btn {
			width: 120rpx;
			height: 72rpx;
			background: #3c9cff;
			color: #ffffff;
			font-size: 26rpx;
			border-radius: 36rpx;
			border: none;
		}
	}
}
</style>