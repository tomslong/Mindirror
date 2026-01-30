import { View, Text } from '@tarojs/components'
import { useState } from 'react'
import Taro from '@tarojs/taro'
import { MessageSquare, Wand, User } from 'lucide-react'
import './index.scss'

interface TabBarProps {
  current: number
}

export default function CustomTabBar({ current }: TabBarProps) {
  const [tabs] = useState([
    {
      pagePath: '/pages/chat/index',
      text: '心镜对话',
      icon: MessageSquare
    },
    {
      pagePath: '/pages/cards/index',
      text: '灵魂卡牌',
      icon: Wand
    },
    {
      pagePath: '/pages/profile/index',
      text: '我的空间',
      icon: User
    }
  ])

  const handleClick = (index: number, pagePath: string) => {
    if (index === current) return
    Taro.switchTab({ url: pagePath })
  }

  return (
    <View className='custom-tabbar'>
      {tabs.map((tab, index) => {
        const IconComponent = tab.icon
        return (
          <View
            key={index}
            className={`tab-item ${current === index ? 'active' : ''}`}
            onClick={() => handleClick(index, tab.pagePath)}
          >
            <View className='tab-icon'>
              <IconComponent
                size={24}
                color={current === index ? '#E8B4B8' : '#999999'}
                strokeWidth={2}
              />
            </View>
            <Text className={`tab-text ${current === index ? 'active' : ''}`}>
              {tab.text}
            </Text>
          </View>
        )
      })}
    </View>
  )
}
