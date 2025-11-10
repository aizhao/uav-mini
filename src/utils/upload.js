// 图片上传工具函数

// API 基础 URL - 根据环境自动选择
const getBaseURL = () => {
	// #ifdef H5
	return '/api'
	// #endif
	
	// #ifndef H5
	return 'http://localhost:3030/api'
	// #endif
}

/**
 * 选择并上传单张图片
 * @param {String} type 图片类型：avatar, product, post, hotspot, common
 * @returns {Promise<String>} 返回图片URL
 */
export const uploadSingleImage = (type = 'common') => {
	return new Promise((resolve, reject) => {
		uni.chooseImage({
			count: 1,
			sizeType: ['compressed'],
			sourceType: ['album', 'camera'],
			success: (res) => {
				const tempFilePath = res.tempFilePaths[0]
				uploadImage(tempFilePath, type).then(resolve).catch(reject)
			},
			fail: (err) => {
				reject(err)
			}
		})
	})
}
