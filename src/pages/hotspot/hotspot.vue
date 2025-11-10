<template>
	<view class="hotspot-container">
		<NavBar title="热点资讯" />
		<view class="hotspot-content" :style="{ paddingTop: navBarHeight + 'px' }">
			<scroll-view 
				class="hotspot-scroll" 
				scroll-y 
				@scrolltolower="loadMore"
				refresher-enabled
				@refresherrefresh="onRefresh"
				:refresher-triggered="refreshing"
			>
				<view class="hotspot-list">
					<view 
						class="hotspot-item" 
						v-for="item in hotspotList" 
						:key="item.id"
						@click="goToDetail(item.id)"
					>
						<image class="hotspot-image" :src="item.image" mode="aspectFill"></image>
						<view class="hotspot-info">
							<text class="hotspot-title">{{ item.title }}</text>
							<text class="hotspot-desc">{{ item.description }}</text>
							<view class="hotspot-footer">
								<text class="hotspot-time">{{ item.createTime }}</text>
								<text class="hotspot-views">👁 {{ item.viewCount }}</text>
							</view>
						</view>
					</view>
				</view>
				<view class="load-more" v-if="loading">
					<text>加载中...</text>
				</view>
				<view class="load-more" v-if="noMore">
					<text>没有更多了</text>
				</view>
			</scroll-view>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import NavBar from '../../components/NavBar.vue'
import { hotspotApi } from '../../utils/api.js'

const navBarHeight = ref(88)
const refreshing = ref(false)
const loading = ref(false)
const noMore = ref(false)
const page = ref(1)
const pageSize = ref(10)

const hotspotList = ref([])

onMounted(() => {
	uni.getSystemInfo({
		success: (res) => {
			navBarHeight.value = (res.statusBarHeight || 0) + 44
		}
	})
	loadHotspots()
})

const loadHotspots = async () => {
	if (loading.value) return
	loading.value = true
	try {
		const res = await hotspotApi.getHotspotList({
			page: page.value,
			pageSize: pageSize.value
		})
		if (res.code === 200) {
			if (page.value === 1) {
				hotspotList.value = res.data.list
			} else {
				hotspotList.value = [...hotspotList.value, ...res.data.list]
			}
			noMore.value = res.data.list.length < pageSize.value
		}
	} catch (error) {
		console.error('加载资讯失败:', error)
	} finally {
		loading.value = false
	}
}

const onRefresh = () => {
	refreshing.value = true
	page.value = 1
	loadHotspots().finally(() => {
		refreshing.value = false
	})
}

const loadMore = () => {
	if (noMore.value || loading.value) return
	page.value++
	loadHotspots()
}

const goToDetail = (id) => {
	uni.navigateTo({
		url: `/pages/hotspot/detail?id=${id}`
	})
}
</script>

<style lang="scss" scoped>
.hotspot-container {
	height: 100vh;
	background: #f5f5f5;
	
	.hotspot-content {
		height: calc(100vh - var(--nav-bar-height));
		
		.hotspot-scroll {
			height: 100%;
			
			.hotspot-list {
				padding: 24rpx;
				
				.hotspot-item {
					display: flex;
					background: #ffffff;
					border-radius: 16rpx;
					padding: 24rpx;
					margin-bottom: 24rpx;
					
					.hotspot-image {
						width: 240rpx;
						height: 180rpx;
						border-radius: 12rpx;
						margin-right: 24rpx;
					}
					
					.hotspot-info {
						flex: 1;
						display: flex;
						flex-direction: column;
						justify-content: space-between;
						
						.hotspot-title {
							font-size: 30rpx;
							font-weight: bold;
							color: #333333;
							margin-bottom: 12rpx;
							overflow: hidden;
							text-overflow: ellipsis;
							display: -webkit-box;
							-webkit-line-clamp: 2;
							-webkit-box-orient: vertical;
						}
						
						.hotspot-desc {
							font-size: 24rpx;
							color: #666666;
							margin-bottom: 16rpx;
							overflow: hidden;
							text-overflow: ellipsis;
							display: -webkit-box;
							-webkit-line-clamp: 2;
							-webkit-box-orient: vertical;
						}
						
						.hotspot-footer {
							display: flex;
							justify-content: space-between;
							align-items: center;
							
							.hotspot-time {
								font-size: 22rpx;
								color: #999999;
							}
							
							.hotspot-views {
								font-size: 22rpx;
								color: #999999;
							}
						}
					}
				}
			}
			
			.load-more {
				text-align: center;
				padding: 32rpx;
				font-size: 26rpx;
				color: #999999;
			}
		}
	}
}
</style>