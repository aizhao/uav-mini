<template>
	<text class="iconfont" :class="iconClass" :style="iconStyle" @click="handleClick"></text>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
	type: {
		type: String,
		required: true
	},
	size: {
		type: [Number, String],
		default: 20
	},
	color: {
		type: String,
		default: '#333'
	}
})

const emit = defineEmits(['click'])

// 图标类名映射
const iconMap = {
	'person': 'icon-user',
	'locked': 'icon-lock',
	'phone': 'icon-phone',
	'search': 'icon-search',
	'cart': 'icon-cart',
	'shop': 'icon-shop',
	'chat': 'icon-chat',
	'heart': 'icon-heart',
	'heart-filled': 'icon-heart-fill',
	'fire': 'icon-fire',
	'location': 'icon-location',
	'email': 'icon-mail',
	'gear': 'icon-setting',
	'info': 'icon-info',
	'redo': 'icon-share'
}

const iconClass = computed(() => {
	return iconMap[props.type] || ''
})

const iconStyle = computed(() => {
	const size = typeof props.size === 'number' ? props.size + 'px' : props.size
	return {
		fontSize: size,
		color: props.color
	}
})

const handleClick = (e) => {
	emit('click', e)
}
</script>

<style lang="scss">
@font-face {
	font-family: 'iconfont';
	src: url('//at.alicdn.com/t/c/font_4739984_1r1smzw6k6r.woff2?t=1731165846668') format('woff2'),
	     url('//at.alicdn.com/t/c/font_4739984_1r1smzw6k6r.woff?t=1731165846668') format('woff'),
	     url('//at.alicdn.com/t/c/font_4739984_1r1smzw6k6r.ttf?t=1731165846668') format('truetype');
}

.iconfont {
	font-family: 'iconfont' !important;
	font-style: normal;
	-webkit-font-smoothing: antialiased;
	-moz-osx-font-smoothing: grayscale;
}

.icon-user:before {
	content: "\e7ae";
}

.icon-lock:before {
	content: "\e7a8";
}

.icon-phone:before {
	content: "\e699";
}

.icon-search:before {
	content: "\e65c";
}

.icon-cart:before {
	content: "\e60f";
}

.icon-shop:before {
	content: "\e65e";
}

.icon-chat:before {
	content: "\e618";
}

.icon-heart:before {
	content: "\e666";
}

.icon-heart-fill:before {
	content: "\e658";
}

.icon-fire:before {
	content: "\e60c";
}

.icon-location:before {
	content: "\e65f";
}

.icon-mail:before {
	content: "\e66a";
}

.icon-setting:before {
	content: "\e614";
}

.icon-info:before {
	content: "\e61f";
}

.icon-share:before {
	content: "\e636";
}
</style>

