import { View, Text, Button } from '@tarojs/components'
import { useState } from 'react'
import CustomTabBar from '../../components/CustomTabBar'
import { Sparkles } from 'lucide-react'
import './index.scss'

interface Card {
  id: number
  animal: string
  keywords: string[]
  description: string
  createdAt: string
}

export default function Cards() {
  const [cards] = useState<Card[]>([
    {
      id: 1,
      animal: '冰岛海鹦',
      keywords: ['极致理性', '外冷内热', '暗夜行者'],
      description: '你像海鹦一样，外表看起来平静沉稳，但内心有着丰富的情感世界。你习惯在深夜思考人生，对世界有着独特的观察视角。',
      createdAt: '2024-01-20'
    }
  ])

  const handleStartTest = () => {
    // 跳转到测试页面
    console.log('跳转到测试页面')
  }

  return (
    <View className='cards-page'>
      <View className='header'>
        <Text className='title'>我的灵魂卡牌</Text>
        <Text className='subtitle'>探索内心深处的自己</Text>
      </View>

      {cards.length === 0 ? (
        <View className='empty-state'>
          <View className='empty-icon'>
            <Sparkles size={64} color='#E8B4B8' />
          </View>
          <Text className='empty-title'>还没有灵魂卡牌</Text>
          <Text className='empty-desc'>
            探索内心深处，发现属于你的灵魂动物
          </Text>
          <Button className='start-btn' onClick={handleStartTest}>
            开始灵魂测试
          </Button>
        </View>
      ) : (
        <View className='cards-list'>
          {cards.map(card => (
            <View key={card.id} className='card'>
              <View className='card-header'>
                <Text className='card-animal'>{card.animal}</Text>
                <Text className='card-date'>{card.createdAt}</Text>
              </View>

              <View className='card-keywords'>
                {card.keywords.map(keyword => (
                  <View key={keyword} className='keyword-tag'>
                    <Text>{keyword}</Text>
                  </View>
                ))}
              </View>

              <View className='card-description'>
                <Text>{card.description}</Text>
              </View>

              <View className='card-actions'>
                <Button className='unlock-btn'>
                  解锁深度解析 ¥9.9
                </Button>
              </View>
            </View>
          ))}

          <View className='new-test-card'>
            <Text className='plus-icon'>+</Text>
            <Text className='new-test-text'>开始新测试</Text>
          </View>
        </View>
      )}

      <CustomTabBar current={1} />
    </View>
  )
}
