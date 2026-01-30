import { PropsWithChildren } from 'react'
import { useLaunch } from '@tarojs/taro'
import './app.scss'

function App({ children }: PropsWithChildren<any>) {
  useLaunch(() => {
    console.log('App launched.')

    // 根据时间设置主题
    const hour = new Date().getHours()
    const isNight = hour < 7 || hour >= 18

    // 设置页面主题色到 body
    if (typeof document !== 'undefined') {
      document.body.dataset.theme = isNight ? 'night' : 'day'
    }
  })

  // children 是将要会渲染的页面
  return children
}

export default App
