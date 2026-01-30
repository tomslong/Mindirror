// API 响应类型
interface ApiResponse<T = any> {
  code: number
  data: T
  message: string
}

// AI 请求类型
interface AIChatRequest {
  messages: {
    role: 'user' | 'assistant'
    content: string
  }[]
}

interface AIChatResponse {
  reply: string
}

// 测试分析请求
interface AnalyzeTestRequest {
  answers: string[]
}

interface AnalyzeTestResponse {
  animal: string
  keywords: string[]
  description: string
  deepAnalysis?: string
  futureForecast?: string
}

// 卡牌数据
interface TestResult {
  id: number
  animal: string
  keywords: string[]
  description: string
  createdAt: string
  isUnlocked: boolean
  deepAnalysis?: string
  futureForecast?: string
}

export type {
  ApiResponse,
  AIChatRequest,
  AIChatResponse,
  AnalyzeTestRequest,
  AnalyzeTestResponse,
  TestResult
}
