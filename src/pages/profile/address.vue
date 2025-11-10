<template>
	<view class="address-container">
		<NavBar title="地址管理" />
		<view class="address-content" :style="{ paddingTop: navBarHeight + 'px' }">
			<view v-if="addressList.length === 0" class="empty-address">
				<Icon type="location" :size="80" color="#ccc"></Icon>
				<text class="empty-text">暂无地址</text>
				<button class="add-btn" @click="goToAddAddress">添加地址</button>
			</view>
			
			<view v-else class="address-list">
				<view class="address-item" v-for="item in addressList" :key="item.id">
					<view class="address-info" @click="editAddress(item.id)">
						<view class="address-header">
							<text class="address-name">{{ item.name }}</text>
							<text class="address-phone">{{ item.phone }}</text>
							<text class="default-tag" v-if="item.isDefault">默认</text>
						</view>
						<text class="address-detail">{{ item.province }}{{ item.city }}{{ item.district }}{{ item.detail }}</text>
					</view>
					<view class="address-actions">
						<text class="action-btn" @click="setDefault(item.id)" v-if="!item.isDefault">设为默认</text>
						<text class="action-btn edit" @click="editAddress(item.id)">编辑</text>
						<text class="action-btn delete" @click="deleteAddress(item.id)">删除</text>
					</view>
				</view>
			</view>
			
			<view class="add-address-btn" @click="goToAddAddress">
				<text class="add-icon">+</text>
				<text class="add-text">添加新地址</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

import Icon from '../../components/Icon.vue'
import NavBar from '../../components/NavBar.vue'
import { addressApi } from '../../utils/api.js'

const navBarHeight = ref(88)
const addressList = ref([
	{
		id: 1,
		name: '张三',
		phone: '13800138000',
		province: '北京市',
		city: '北京市',
		district: '朝阳区',
		detail: '某某街道某某楼',
		isDefault: true
	}
])

onMounted(() => {
	uni.getSystemInfo({
		success: (res) => {
			navBarHeight.value = (res.statusBarHeight || 0) + 44
		}
	})
	loadAddressList()
})

const loadAddressList = async () => {
	try {
		const res = await addressApi.getAddressList()
		if (res.code === 200) {
			addressList.value = res.data
		}
	} catch (error) {
		console.error('加载地址列表失败:', error)
	}
}

const goToAddAddress = () => {
	uni.navigateTo({
		url: '/pages/profile/address-edit'
	})
}

const editAddress = (id) => {
	uni.navigateTo({
		url: `/pages/profile/address-edit?id=${id}`
	})
}

const setDefault = async (id) => {
	try {
		await addressApi.setDefaultAddress(id)
		uni.showToast({
			title: '设置成功',
			icon: 'success'
		})
		loadAddressList()
	} catch (error) {
		console.error('设置默认地址失败:', error)
	}
}

const deleteAddress = (id) => {
	uni.showModal({
		title: '提示',
		content: '确认要删除该地址吗？',
		success: async (res) => {
			if (res.confirm) {
				try {
					await addressApi.deleteAddress(id)
					uni.showToast({
						title: '删除成功',
						icon: 'success'
					})
					loadAddressList()
				} catch (error) {
					console.error('删除地址失败:', error)
				}
			}
		}
	})
}
</script>

<style lang="scss" scoped>
.address-container {
	min-height: 100vh;
	background: #f5f5f5;
	
	.address-content {
		padding-bottom: 120rpx;
		
		.empty-address {
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			padding: 200rpx 0;
			
			.empty-icon {
				font-size: 120rpx;
				margin-bottom: 32rpx;
			}
			
			.empty-text {
				font-size: 28rpx;
				color: #999999;
				margin-bottom: 48rpx;
			}
			
			.add-btn {
				width: 240rpx;
				height: 80rpx;
				background: #3c9cff;
				color: #ffffff;
				font-size: 28rpx;
				border-radius: 40rpx;
				border: none;
			}
		}
		
		.address-list {
			padding: 24rpx;
			
			.address-item {
				background: #ffffff;
				border-radius: 16rpx;
				padding: 32rpx;
				margin-bottom: 24rpx;
				
				.address-info {
					margin-bottom: 24rpx;
					
					.address-header {
						display: flex;
						align-items: center;
						margin-bottom: 16rpx;
						
						.address-name {
							font-size: 28rpx;
							font-weight: bold;
							color: #333333;
							margin-right: 24rpx;
						}
						
						.address-phone {
							font-size: 28rpx;
							color: #666666;
							margin-right: 16rpx;
						}
						
						.default-tag {
							padding: 4rpx 12rpx;
							background: #ff6b6b;
							color: #ffffff;
							font-size: 20rpx;
							border-radius: 4rpx;
						}
					}
					
					.address-detail {
						font-size: 26rpx;
						color: #666666;
						line-height: 1.6;
					}
				}
				
				.address-actions {
					display: flex;
					justify-content: flex-end;
					gap: 24rpx;
					padding-top: 24rpx;
					border-top: 1rpx solid #f0f0f0;
					
					.action-btn {
						font-size: 26rpx;
						color: #3c9cff;
						
						&.edit {
							color: #19be6b;
						}
						
						&.delete {
							color: #ff6b6b;
						}
					}
				}
			}
		}
		
		.add-address-btn {
			position: fixed;
			left: 32rpx;
			right: 32rpx;
			bottom: 32rpx;
			height: 96rpx;
			background: #3c9cff;
			border-radius: 48rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			
			.add-icon {
				font-size: 48rpx;
				color: #ffffff;
				margin-right: 16rpx;
			}
			
			.add-text {
				font-size: 32rpx;
				color: #ffffff;
				font-weight: bold;
			}
		}
	}
}
</style>