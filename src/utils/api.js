import request from './request.js'

// 用户相关接口
export const userApi = {
	// 登录
	login: (data) => request.post('/auth/login', data),
	// 注册
	register: (data) => request.post('/auth/register', data),
	// 获取用户信息
	getUserInfo: () => request.get('/user/info'),
	// 更新用户信息
	updateUserInfo: (data) => request.put('/user/info', data),
	// 上传头像 - 已废弃，请使用 utils/upload.js 中的 uploadSingleImage('avatar')
	uploadAvatar: (filePath) => {
		// 获取基础 URL
		const baseURL = 'http://localhost:3030/api'
		
		return new Promise((resolve, reject) => {
			uni.uploadFile({
				url: baseURL + '/user/avatar',
				filePath: filePath,
				name: 'file',
				header: {
					Authorization: `Bearer ${uni.getStorageSync('token')}`
				},
				success: (res) => {
					try {
						const data = JSON.parse(res.data)
						resolve(data)
					} catch (e) {
						reject(e)
					}
				},
				fail: reject
			})
		})
	}
}

// 地址相关接口
export const addressApi = {
	// 获取地址列表
	getAddressList: () => request.get('/address/list'),
	// 添加地址
	addAddress: (data) => request.post('/address/add', data),
	// 更新地址
	updateAddress: (id, data) => request.put(`/address/${id}`, data),
	// 删除地址
	deleteAddress: (id) => request.delete(`/address/${id}`),
	// 设置默认地址
	setDefaultAddress: (id) => request.put(`/address/${id}/default`)
}

// 商品相关接口
export const productApi = {
	// 获取商品列表
	getProductList: (params) => request.get('/product/list', params),
	// 获取商品详情
	getProductDetail: (id) => request.get(`/product/${id}`),
	// 搜索商品
	searchProduct: (keyword) => request.get('/product/search', { keyword }),
	// 获取商品分类
	getProductCategories: () => request.get('/product/categories')
}

// 购物车相关接口
export const cartApi = {
	// 获取购物车列表
	getCartList: () => request.get('/cart/list'),
	// 添加商品到购物车
	addToCart: (data) => request.post('/cart/add', data),
	// 更新购物车商品数量
	updateCartItem: (id, data) => request.put(`/cart/${id}`, data),
	// 删除购物车商品
	deleteCartItem: (id) => request.delete(`/cart/${id}`),
	// 清空购物车
	clearCart: () => request.delete('/cart/clear')
}

// 订单相关接口
export const orderApi = {
	// 创建订单
	createOrder: (data) => request.post('/order/create', data),
	// 获取订单列表
	getOrderList: (params) => request.get('/order/list', params),
	// 获取订单详情
	getOrderDetail: (id) => request.get(`/order/${id}`),
	// 取消订单
	cancelOrder: (id) => request.put(`/order/${id}/cancel`),
	// 支付订单
	payOrder: (id, data) => request.post(`/order/${id}/pay`, data)
}

// 热点资讯相关接口
export const hotspotApi = {
	// 获取资讯列表
	getHotspotList: (params) => request.get('/hotspot/list', params),
	// 获取资讯详情
	getHotspotDetail: (id) => request.get(`/hotspot/${id}`),
	// 获取热门资讯
	getHotHotspots: () => request.get('/hotspot/hot')
}

// 社区相关接口
export const communityApi = {
	// 获取帖子列表
	getPostList: (params) => request.get('/community/posts', params),
	// 获取帖子详情
	getPostDetail: (id) => request.get(`/community/posts/${id}`),
	// 发布帖子
	createPost: (data) => request.post('/community/posts', data),
	// 删除帖子
	deletePost: (id) => request.delete(`/community/posts/${id}`),
	// 点赞帖子
	likePost: (id) => request.post(`/community/posts/${id}/like`),
	// 取消点赞
	unlikePost: (id) => request.delete(`/community/posts/${id}/like`),
	// 评论帖子
	commentPost: (id, data) => request.post(`/community/posts/${id}/comments`, data),
	// 回复评论
	replyComment: (postId, commentId, data) => request.post(`/community/posts/${postId}/comments/${commentId}/reply`, data),
	// 删除评论
	deleteComment: (postId, commentId) => request.delete(`/community/posts/${postId}/comments/${commentId}`)
}
