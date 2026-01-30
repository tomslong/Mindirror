import type {
  AIChatRequest,
  AIChatResponse,
  AnalyzeTestRequest,
  AnalyzeTestResponse,
  TestResult
} from './types'

// 云函数名称配置
const CLOUD_FUNCTIONS = {
  CHAT: 'chat', // AI聊天
  ANALYZE_TEST: 'analyzeTest' // 测试分析
}

/**
 * 调用云函数
 */
async function callCloudFunction<T = any>(
  name: string,
  data?: any
): Promise<T> {
  try {
    // @ts-ignore - Taro 云开发类型
    const result = await Taro.cloud.callFunction({
      name,
      data
    })
    return result.result as T
  } catch (error) {
    console.error('云函数调用失败:', error)
    throw error
  }
}

/**
 * AI聊天
 */
export async function chatWithAI(messages: AIChatRequest['messages']) {
  try {
    const response = await callCloudFunction<AIChatResponse>(
      CLOUD_FUNCTIONS.CHAT,
      { messages }
    )
    return response
  } catch (error) {
    // 如果云函数未配置，返回模拟数据
    console.warn('云函数未配置，返回模拟回复')
    return {
      reply: '我理解你的感受。能多跟我说说吗？'
    }
  }
}

/**
 * 分析测试结果
 */
export async function analyzeTestResult(
  answers: AnalyzeTestRequest['answers']
): Promise<AnalyzeTestResponse> {
  try {
    const response = await callCloudFunction<AnalyzeTestResponse>(
      CLOUD_FUNCTIONS.ANALYZE_TEST,
      { answers }
    )
    return response
  } catch (error) {
    // 如果云函数未配置，返回模拟数据
    console.warn('云函数未配置，返回模拟分析结果')
    return getMockAnalysisResult()
  }
}

/**
 * 获取用户的所有测试结果
 */
export async function getUserTestResults(): Promise<TestResult[]> {
  try {
    // TODO: 从云数据库获取
    return []
  } catch (error) {
    console.error('获取测试结果失败:', error)
    return []
  }
}

/**
 * 保存测试结果
 */
export async function saveTestResult(
  result: Omit<TestResult, 'id' | 'createdAt'>
): Promise<TestResult> {
  try {
    // TODO: 保存到云数据库
    const newResult: TestResult = {
      ...result,
      id: Date.now(),
      createdAt: new Date().toISOString().split('T')[0]
    }
    return newResult
  } catch (error) {
    console.error('保存测试结果失败:', error)
    throw error
  }
}

/**
 * 解锁深度报告
 */
export async function unlockDeepReport(testId: number): Promise<boolean> {
  try {
    // TODO: 调用支付接口
    return true
  } catch (error) {
    console.error('解锁失败:', error)
    return false
  }
}

// ========== 模拟数据（开发阶段使用） ==========

function getMockAnalysisResult(): AnalyzeTestResponse {
  const animals = [
    {
      animal: '冰岛海鹦',
      keywords: ['极致理性', '外冷内热', '暗夜行者'],
      description: '你像海鹦一样，外表看起来平静沉稳，但内心有着丰富的情感世界。你习惯在深夜思考人生，对世界有着独特的观察视角。'
    },
    {
      animal: '雪豹',
      keywords: ['独处力量', '高冷优雅', '王者之心'],
      description: '你如雪豹般独立而优雅，享受孤独带来的力量。你不随波逐流，始终保持着自己的节奏和原则。'
    },
    {
      animal: '座头鲸',
      keywords: ['浪漫主义', '深情款款', '灵魂歌者'],
      description: '你像座头鲸一样，内心充满浪漫和诗意。你的情感深沉而丰富，总能发现生活中的美好。'
    },
    {
      animal: '猫头鹰',
      keywords: ['智慧观察', '夜之哲思', '冷静洞察'],
      description: '你如猫头鹰般睿智，善于在黑暗中看清真相。你的思考深邃，常常能洞察事物的本质。'
    }
  ]

  return animals[Math.floor(Math.random() * animals.length)]
}

export default {
  chatWithAI,
  analyzeTestResult,
  getUserTestResults,
  saveTestResult,
  unlockDeepReport
}
