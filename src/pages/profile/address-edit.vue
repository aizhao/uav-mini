<template>
	<view class="edit-container">
		<NavBar title="编辑地址" />
		<view class="edit-content" :style="{ paddingTop: navBarHeight + 'px' }">
			<view class="form-section">
				<view class="form-item">
					<text class="label">收货人</text>
					<input class="input" type="text" v-model="formData.name" placeholder="请输入收货人姓名" />
				</view>
				
				<view class="form-item">
					<text class="label">手机号</text>
					<input class="input" type="text" v-model="formData.phone" placeholder="请输入手机号" maxlength="11" />
				</view>
				
				<view class="form-item" @click="chooseLocation">
					<text class="label">所在地</text>
					<view class="picker-view">
						<text :class="{ placeholder: !formData.province }">
							{{ formData.province ? `${formData.province} ${formData.city} ${formData.district}` : '请选择所在地' }}
						</text>
						<text class="arrow">></text>
					</view>
				</view>
				
				<view class="form-item">
					<text class="label">详细地址</text>
					<input class="input" type="text" v-model="formData.detail" placeholder="请输入详细地址" />
				</view>
				
				<view class="form-item">
					<view class="switch-wrapper">
						<text class="label">设为默认地址</text>
						<switch :checked="formData.isDefault" @change="onDefaultChange" />
					</view>
				</view>
			</view>
			
			<button class="save-btn" @click="handleSave" :loading="loading">保存</button>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import NavBar from '../../components/NavBar.vue'
import { addressApi } from '../../utils/api.js'

const navBarHeight = ref(88)
const loading = ref(false)
const addressId = ref('')

const formData = ref({
	name: '',
	phone: '',
	province: '',
	city: '',
	district: '',
	detail: '',
	isDefault: false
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
	addressId.value = options.id || ''
	
	if (addressId.value) {
		loadAddressDetail()
	}
})

const loadAddressDetail = async () => {
	try {
		const res = await addressApi.getAddressList()
		if (res.code === 200) {
			const address = res.data.find(item => item.id === parseInt(addressId.value))
			if (address) {
				formData.value = { ...address }
			}
		}
	} catch (error) {
		console.error('加载地址详情失败:', error)
	}
}

const chooseLocation = () => {
	uni.chooseLocation({
		success: (res) => {
			// 这里需要解析地址获取省市区信息
			formData.value.detail = res.address
			// 实际项目中应该调用地址解析API
		}
	})
}

const onDefaultChange = (e) => {
	formData.value.isDefault = e.detail.value
}

const handleSave = async () => {
	if (!formData.value.name) {
		uni.showToast({
			title: '请输入收货人姓名',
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
	
	if (!formData.value.detail) {
		uni.showToast({
			title: '请输入详细地址',
			icon: 'none'
		})
		return
	}
	
	loading.value = true
	try {
		if (addressId.value) {
			await addressApi.updateAddress(addressId.value, formData.value)
		} else {
			await addressApi.addAddress(formData.value)
		}
		uni.showToast({
			title: '保存成功',
			icon: 'success'
		})
		setTimeout(() => {
			uni.navigateBack()
		}, 1500)
	} catch (error) {
		console.error('保存地址失败:', error)
	} finally {
		loading.value = false
	}
}
</script>

<style lang="scss" scoped>
.edit-container {
	min-height: 100vh;
	background: #f5f5f5;
	
	.edit-content {
		padding: 32rpx;
		
		.form-section {
			background: #ffffff;
			border-radius: 16rpx;
			overflow: hidden;
			margin-bottom: 32rpx;
			
			.form-item {
				display: flex;
				align-items: center;
				padding: 32rpx;
				border-bottom: 1rpx solid #f0f0f0;
				
				&:last-child {
					border-bottom: none;
				}
				
				.label {
					width: 160rpx;
					font-size: 28rpx;
					color: #333333;
				}
				
				.input {
					flex: 1;
					font-size: 28rpx;
					color: #333333;
					text-align: right;
				}
				
				.picker-view {
					flex: 1;
					display: flex;
					justify-content: flex-end;
					align-items: center;
					
					text {
						font-size: 28rpx;
						color: #333333;
						
						&.placeholder {
							color: #999999;
						}
					}
					
					.arrow {
						margin-left: 16rpx;
						font-size: 32rpx;
						color: #999999;
					}
				}
				
				.switch-wrapper {
					flex: 1;
					display: flex;
					justify-content: space-between;
					align-items: center;
				}
			}
		}
		
		.save-btn {
			width: 100%;
			height: 96rpx;
			background: #3c9cff;
			color: #ffffff;
			font-size: 32rpx;
			border-radius: 24rpx;
			border: none;
		}
	}
}
</style>