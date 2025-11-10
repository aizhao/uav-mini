/**
 * 登录检查工具
 */
import { useUserStore } from '../store/user'

/**
 * 检查是否登录，如果未登录则跳转到登录页
 * @param {String} message - 提示信息，默认为"请先登录"
 * @returns {Boolean} 是否已登录
 */
export function checkLogin(message = '请先登录') {
	const userStore = useUserStore()
	
	if (!userStore.isLogin) {
		uni.showToast({
			title: message,
			icon: 'none',
			duration: 2000
		})
		
		setTimeout(() => {
			uni.navigateTo({
				url: '/pages/login/login'
			})
		}, 500)
		
		return false
	}
	
	return true
}
