import { View, Text, Button, Progress } from '@tarojs/components'
import { useState } from 'react'
import './index.scss'

interface Question {
  id: number
  question: string
  options: string[]
}

export default function Test() {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [analyzing, setAnalyzing] = useState(false)

  const questions: Question[] = [
    {
      id: 1,
      question: '深夜独自一人时，你会选择？',
      options: ['听轻柔的音乐', '看一部老电影', '对着窗外发呆', '写点东西']
    },
    {
      id: 2,
      question: '朋友遇到困难时，你通常？',
      options: ['直接给解决方案', '陪伴倾听', '默默帮忙', '分析原因']
    },
    {
      id: 3,
      question: '在人群中，你更倾向于？',
      options: ['成为焦点', '观察者', '小圈子交流', '独自待着']
    },
    {
      id: 4,
      question: '面对压力，你的反应是？',
      options: ['立即行动', '先思考再行动', '寻找支持', '独自消化']
    },
    {
      id: 5,
      question: '你最向往的生活方式？',
      options: ['热闹都市', '海边小屋', '山林隐居', '环球旅行']
    },
    {
      id: 6,
      question: '如果可以重生，你想成为？',
      options: ['自由的鸟', '深海的鱼', '森林的鹿', '沙漠的骆驼']
    },
    {
      id: 7,
      question: '你的梦境通常是什么风格？',
      options: ['色彩斑斓', '黑白电影', '超现实', '日常生活']
    },
    {
      id: 8,
      question: '你觉得什么最珍贵？',
      options: ['自由', '陪伴', '理解', '成长']
    }
  ]

  const currentQuestion = questions[currentStep]
  const progress = ((currentStep + 1) / questions.length) * 100

  const handleSelect = (option: string) => {
    const newAnswers = [...answers, option]
    setAnswers(newAnswers)

    if (currentStep < questions.length - 1) {
      setTimeout(() => {
        setCurrentStep(currentStep + 1)
      }, 300)
    } else {
      // 测试完成，开始分析
      startAnalysis(newAnswers)
    }
  }

  const startAnalysis = (userAnswers: string[]) => {
    setAnalyzing(true)
    // TODO: 调用AI分析
    setTimeout(() => {
      // 跳转到结果页面
      console.log('分析完成', userAnswers)
      setAnalyzing(false)
    }, 3000)
  }

  if (analyzing) {
    return (
      <View className='test-page analyzing'>
        <View className='analyzing-content'>
          <View className='spinner'></View>
          <Text className='analyzing-text'>正在分析你的灵魂...</Text>
          <Text className='analyzing-subtext'>
            AI正在探索你的内心世界
          </Text>
        </View>
      </View>
    )
  }

  return (
    <View className='test-page'>
      <View className='progress-bar'>
        <View className='progress-info'>
          <Text className='progress-text'>
            {currentStep + 1} / {questions.length}
          </Text>
        </View>
        <Progress
          percent={progress}
          strokeWidth={4}
          activeColor='#7C3AED'
          backgroundColor='#E5E7EB'
        />
      </View>

      <View className='question-card'>
        <View className='question-number'>
          <Text>Q{currentQuestion.id}</Text>
        </View>
        <Text className='question-text'>{currentQuestion.question}</Text>

        <View className='options-list'>
          {currentQuestion.options.map((option, index) => (
            <View
              key={index}
              className='option-item'
              onClick={() => handleSelect(option)}
            >
              <Text className='option-text'>{option}</Text>
              <Text className='option-arrow'>›</Text>
            </View>
          ))}
        </View>
      </View>

      <View className='tips'>
        <Text className='tips-text'>💡 跟随直觉选择，没有标准答案</Text>
      </View>
    </View>
  )
}
