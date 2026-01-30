import { useState, useEffect } from 'react'

export type ThemeMode = 'day' | 'night'

interface ThemeConfig {
  mode: ThemeMode
  colors: {
    background: string
    cardBackground: string
    textPrimary: string
    textSecondary: string
    accent: string
  }
  gradients: {
    mystical: string
    primary: string
    rose: string
  }
}

// 日间主题配置
const dayTheme: ThemeConfig = {
  mode: 'day',
  colors: {
    background: '#F9EBEA',
    cardBackground: '#FFFFFF',
    textPrimary: '#3D3D3D',
    textSecondary: '#7A7A7A',
    accent: '#E8B4B8'
  },
  gradients: {
    mystical: 'linear-gradient(135deg, #F9EBEA 0%, #F5EDE6 50%, #EBF3F3 100%)',
    primary: 'linear-gradient(135deg, #E8B4B8 0%, #D4A09C 100%)',
    rose: 'linear-gradient(135deg, #F9EBEA 0%, #F5EDE6 100%)'
  }
}

// 夜间主题配置
const nightTheme: ThemeConfig = {
  mode: 'night',
  colors: {
    background: '#0D0D0D',
    cardBackground: '#1A1A1A',
    textPrimary: '#EDEDED',
    textSecondary: '#A8A8A8',
    accent: '#B89B8F'
  },
  gradients: {
    mystical: 'radial-gradient(circle at 30% 40%, rgba(184, 155, 143, 0.15) 0%, transparent 40%), radial-gradient(circle at 70% 60%, rgba(232, 180, 184, 0.1) 0%, transparent 40%), linear-gradient(135deg, #0D0D0D 0%, #1A1A2E 100%)',
    primary: 'linear-gradient(135deg, #B89B8F 0%, #A08070 100%)',
    rose: 'linear-gradient(135deg, #1A1A2E 0%, #0F0F1A 100%)'
  }
}

/**
 * 根据当前时间判断主题
 * @returns 'day' | 'night'
 */
function getThemeByTime(): ThemeMode {
  const hour = new Date().getHours()

  // 7:00 - 18:00 为日间
  if (hour >= 7 && hour < 18) {
    return 'day'
  }

  // 其他时间为夜间
  return 'night'
}

/**
 * 主题Hook
 * 根据系统时间自动切换日间/夜间主题
 */
export function useTheme() {
  const [theme, setTheme] = useState<ThemeConfig>(dayTheme)
  const [mode, setMode] = useState<ThemeMode>('day')

  useEffect(() => {
    // 初始化主题
    const currentMode = getThemeByTime()
    setMode(currentMode)
    setTheme(currentMode === 'day' ? dayTheme : nightTheme)

    // 每分钟检查一次时间变化
    const timer = setInterval(() => {
      const newMode = getThemeByTime()
      if (newMode !== mode) {
        setMode(newMode)
        setTheme(newMode === 'day' ? dayTheme : nightTheme)
      }
    }, 60000) // 60秒检查一次

    return () => clearInterval(timer)
  }, [mode])

  return {
    theme,
    mode,
    isDay: mode === 'day',
    isNight: mode === 'night'
  }
}

export { dayTheme, nightTheme }
