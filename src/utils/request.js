// API请求工具
const BASE_URL = '/api'

// 请求拦截器
const request = (options) => {
	return new Promise((resolve, reject) => {
		// 获取token
		const token = uni.getStorageSync('token')
		
		// 构建完整URL
		const fullUrl = BASE_URL + options.url
		
		// 默认配置
		const defaultOptions = {
			...options,
			url: fullUrl,
			method: options.method || 'GET',
			header: {
				'Content-Type': 'application/json',
				...options.header
			}
		}
		
		// 添加token
		if (token) {
			defaultOptions.header.Authorization = `Bearer ${token}`
		}
		
		// 发送请求
		uni.request({
			...defaultOptions,
			success: (res) => {
				if (res.statusCode === 200) {
					if (res.data.code === 200) {
						resolve(res.data)
					} else if (res.data.code === 401) {
						// token过期，跳转登录
						uni.removeStorageSync('token')
						uni.removeStorageSync('userInfo')
						uni.reLaunch({
							url: '/pages/login/login'
						})
						reject(res.data)
					} else {
						uni.showToast({
							title: res.data.message || '请求失败',
							icon: 'none'
						})
						reject(res.data)
					}
				} else {
					uni.showToast({
						title: '网络错误',
						icon: 'none'
					})
					reject(res)
				}
			},
			fail: (err) => {
				uni.showToast({
					title: '网络错误',
					icon: 'none'
				})
				reject(err)
			}
		})
	})
}

export default {
	get: (url, params = {}) => {
		// 过滤掉 undefined、null 和空字符串的参数
		const validParams = Object.keys(params).filter(key => {
			const value = params[key]
			return value !== undefined && value !== null && value !== ''
		})
		
		const queryString = validParams.length 
			? '?' + validParams.map(key => `${key}=${params[key]}`).join('&')
			: ''
		
		return request({
			url: url + queryString,
			method: 'GET'
		})
	},
	post: (url, data = {}) => {
		return request({
			url,
			method: 'POST',
			data
		})
	},
	put: (url, data = {}) => {
		return request({
			url,
			method: 'PUT',
			data
		})
	},
	delete: (url, data = {}) => {
		return request({
			url,
			method: 'DELETE',
			data
		})
	}
}
