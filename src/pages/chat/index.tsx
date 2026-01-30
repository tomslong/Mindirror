import { View, Text, ScrollView, Input, Button } from '@tarojs/components'
import { useState } from 'react'
import { useTheme } from '../../utils/useTheme'
import CustomTabBar from '../../components/CustomTabBar'
import { Sparkles } from 'lucide-react'
import './index.scss'

interface Message {
  id: number
  type: 'user' | 'ai'
  content: string
}

export default function Chat() {
  const { mode, isNight } = useTheme()
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: 'ai',
      content: isNight
        ? '深夜了，这里是一个安全的空间。我是心镜Lab的AI咨询师，在这儿听你倾诉...'
        : '愿你的心情像今天的阳光一样温暖。我是心镜Lab的AI咨询师，今天想聊些什么呢？'
    }
  ])
  const [inputText, setInputText] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSend = async () => {
    if (!inputText.trim()) return

    // 添加用户消息
    const userMsg: Message = {
      id: Date.now(),
      type: 'user',
      content: inputText
    }
    setMessages(prev => [...prev, userMsg])
    setInputText('')
    setLoading(true)

    // TODO: 调用AI API
    // 模拟AI回复
    setTimeout(() => {
      const aiMsg: Message = {
        id: Date.now() + 1,
        type: 'ai',
        content: '我理解你的感受。能多跟我说说吗？'
      }
      setMessages(prev => [...prev, aiMsg])
      setLoading(false)
    }, 1000)
  }

  return (
    <View className={`chat-page theme-${mode}`}>
      <View className='chat-container'>
        <ScrollView scrollY className='message-list'>
          {messages.map(msg => (
            <View key={msg.id} className={`message ${msg.type}`}>
              {msg.type === 'ai' && (
                <View className='ai-avatar'>
                  <Sparkles size={20} color='#E8B4B8' />
                </View>
              )}
              <View className={`bubble ${msg.type}`}>
                <Text>{msg.content}</Text>
              </View>
            </View>
          ))}
          {loading && (
            <View className='message ai'>
              <View className='ai-avatar'>
                <View className='avatar-icon pulsing'>
                  <Sparkles size={20} color='#E8B4B8' />
                </View>
              </View>
              <View className='bubble ai typing'>
                <View className='typing-indicator'>
                  <View className='dot'></View>
                  <View className='dot'></View>
                  <View className='dot'></View>
                </View>
              </View>
            </View>
          )}
        </ScrollView>
      </View>

      <View className='input-area'>
        <Input
          className='input'
          value={inputText}
          onInput={e => setInputText(e.detail.value)}
          placeholder='写下你的想法...'
          placeholderClass='placeholder'
        />
        <Button
          className='send-btn'
          onClick={handleSend}
          disabled={!inputText.trim() || loading}
        >
          发送
        </Button>
      </View>

      <CustomTabBar current={0} />
    </View>
  )
}
