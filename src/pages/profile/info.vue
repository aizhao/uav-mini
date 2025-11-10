<template>
	<view class="info-container">
		<NavBar title="个人信息" />
		<view class="info-content" :style="{ paddingTop: navBarHeight + 'px' }">
			<view class="form-section">
				<view class="form-item" @click="changeAvatar">
					<text class="label">头像</text>
					<image class="avatar" :src="formData.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100'" mode="aspectFill"></image>
					<text class="arrow">></text>
				</view>
				
				<view class="form-item">
					<text class="label">昵称</text>
					<input class="input" type="text" v-model="formData.nickname" placeholder="请输入昵称" />
				</view>
				
				<view class="form-item">
					<text class="label">性别</text>
					<picker :range="genderOptions" range-key="label" @change="onGenderChange">
						<view class="picker-view">
							<text :class="{ placeholder: !formData.gender }">
								{{ formData.gender ? genderOptions.find(g => g.value === formData.gender)?.label : '请选择' }}
							</text>
							<text class="arrow">></text>
						</view>
					</picker>
				</view>
				
				<view class="form-item">
					<text class="label">年龄</text>
					<input class="input" type="number" v-model="formData.age" placeholder="请输入年龄" />
				</view>
				
				<view class="form-item">
					<text class="label">手机号</text>
					<input class="input" type="text" v-model="formData.phone" placeholder="请输入手机号" />
				</view>
				
				<view class="form-item">
					<text class="label">邮箱</text>
					<input class="input" type="text" v-model="formData.email" placeholder="请输入邮箱" />
				</view>
			</view>
			
			<button class="save-btn" @click="handleSave" :loading="loading">保存</button>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import NavBar from '../../components/NavBar.vue'
import { useUserStore } from '../../store/user'
import { userApi } from '../../utils/api.js'

const userStore = useUserStore()
const navBarHeight = ref(88)
const loading = ref(false)

const genderOptions = [
	{ label: '男', value: 'male' },
	{ label: '女', value: 'female' },
	{ label: '保密', value: 'secret' }
]

const formData = ref({
	avatar: '',
	nickname: '',
	gender: '',
	age: null,
	phone: '',
	email: ''
})

onMounted(() => {
	uni.getSystemInfo({
		success: (res) => {
			navBarHeight.value = (res.statusBarHeight || 0) + 44
		}
	})
	
	// 加载用户信息
	formData.value = {
		avatar: userStore.userInfo.avatar || '',
		nickname: userStore.userInfo.nickname || '',
		gender: userStore.userInfo.gender || '',
		age: userStore.userInfo.age || null,
		phone: userStore.userInfo.phone || '',
		email: userStore.userInfo.email || ''
	}
})

const changeAvatar = () => {
	uni.chooseImage({
		count: 1,
		success: async (res) => {
			try {
				const uploadRes = await userApi.uploadAvatar(res.tempFilePaths[0])
				if (uploadRes.code === 200) {
					formData.value.avatar = uploadRes.data.url
					uni.showToast({
						title: '头像上传成功',
						icon: 'success'
					})
				}
			} catch (error) {
				console.error('上传头像失败:', error)
			}
		}
	})
}

const onGenderChange = (e) => {
	formData.value.gender = genderOptions[e.detail.value].value
}

const handleSave = async () => {
	loading.value = true
	try {
		await userStore.updateUserInfo(formData.value)
		uni.showToast({
			title: '保存成功',
			icon: 'success'
		})
		setTimeout(() => {
			uni.navigateBack()
		}, 1500)
	} catch (error) {
		console.error('保存失败:', error)
	} finally {
		loading.value = false
	}
}
</script>

<style lang="scss" scoped>
.info-container {
	min-height: 100vh;
	background: #f5f5f5;
	
	.info-content {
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
				
				.avatar {
					width: 80rpx;
					height: 80rpx;
					border-radius: 40rpx;
					margin-left: auto;
					margin-right: 16rpx;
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
				
				.arrow {
					font-size: 32rpx;
					color: #999999;
					margin-left: 16rpx;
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