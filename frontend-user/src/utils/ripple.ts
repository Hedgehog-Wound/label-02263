/**
 * 为按钮添加涟漪效果
 * @param event 鼠标点击事件
 */
export function createRipple(event: MouseEvent) {
  const button = event.currentTarget as HTMLElement
  
  // 移除之前的涟漪效果
  const existingRipple = button.querySelector('.ripple-effect')
  if (existingRipple) {
    existingRipple.remove()
  }

  // 创建涟漪元素
  const ripple = document.createElement('span')
  ripple.classList.add('ripple-effect')

  // 计算涟漪位置和大小
  const rect = button.getBoundingClientRect()
  const size = Math.max(rect.width, rect.height)
  const x = event.clientX - rect.left - size / 2
  const y = event.clientY - rect.top - size / 2

  ripple.style.width = ripple.style.height = `${size}px`
  ripple.style.left = `${x}px`
  ripple.style.top = `${y}px`

  button.appendChild(ripple)

  // 动画结束后移除元素
  ripple.addEventListener('animationend', () => {
    ripple.remove()
  })
}

/**
 * 为元素绑定涟漪效果
 * @param element 目标元素
 */
export function bindRipple(element: HTMLElement) {
  element.addEventListener('click', createRipple)
}

/**
 * 移除元素的涟漪效果绑定
 * @param element 目标元素
 */
export function unbindRipple(element: HTMLElement) {
  element.removeEventListener('click', createRipple)
}
