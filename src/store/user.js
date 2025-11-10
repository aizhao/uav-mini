import { defineStore } from 'pinia'
import { userApi } from '../utils/api.js'

export const useUserStore = defineStore('user', {
	state: () => ({
		token: '',
		userInfo: {
			id: null,
			username: '',
			nickname: '',
			avatar: '',
			gender: '',
			age: null,
			phone: '',
			email: ''
		},
		isLogin: false
	}),
	
	actions: {
		// 检查登录状态
		checkLogin() {
			const token = uni.getStorageSync('token')
			const userInfo = uni.getStorageSync('userInfo')
			if (token && userInfo) {
				this.token = token
				this.userInfo = userInfo
				this.isLogin = true
			}
		},
		
		// 登录
		async login(loginData) {
			try {
				const res = await userApi.login(loginData)
				if (res.code === 200) {
					this.token = res.data.token
					this.userInfo = res.data.userInfo
					this.isLogin = true
					uni.setStorageSync('token', this.token)
					uni.setStorageSync('userInfo', this.userInfo)
					return Promise.resolve(res)
				}
			} catch (error) {
				return Promise.reject(error)
			}
		},
		
		// 注册
		async register(registerData) {
			try {
				const res = await userApi.register(registerData)
				return Promise.resolve(res)
			} catch (error) {
				return Promise.reject(error)
			}
		},
		
		// 获取用户信息
		async getUserInfo() {
			try {
				const res = await userApi.getUserInfo()
				if (res.code === 200) {
					this.userInfo = res.data
					uni.setStorageSync('userInfo', this.userInfo)
				}
				return Promise.resolve(res)
			} catch (error) {
				return Promise.reject(error)
			}
		},
		
		// 更新用户信息
		async updateUserInfo(data) {
			try {
				const res = await userApi.updateUserInfo(data)
				if (res.code === 200) {
					this.userInfo = { ...this.userInfo, ...data }
					uni.setStorageSync('userInfo', this.userInfo)
				}
				return Promise.resolve(res)
			} catch (error) {
				return Promise.reject(error)
			}
		},
		
		// 退出登录
		logout() {
			this.token = ''
			this.userInfo = {
				id: null,
				username: '',
				nickname: '',
				avatar: '',
				gender: '',
				age: null,
				phone: '',
				email: ''
			}
			this.isLogin = false
			uni.removeStorageSync('token')
			uni.removeStorageSync('userInfo')
		}
	}
})
