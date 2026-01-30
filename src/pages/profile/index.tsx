import { View, Text, Button } from '@tarojs/components'
import CustomTabBar from '../../components/CustomTabBar'
import './index.scss'

export default function Profile() {
  return (
    <View className='profile-page'>
      <View className='header'>
        <View className='avatar'>
          <Text className='avatar-text'>心</Text>
        </View>
        <Text className='username'>探索者</Text>
      </View>

      <View className='stats-section'>
        <View className='stat-item'>
          <Text className='value'>0</Text>
          <Text className='label'>已完成测试</Text>
        </View>
        <View className='stat-divider'></View>
        <View className='stat-item'>
          <Text className='value'>0</Text>
          <Text className='label'>解锁深度报告</Text>
        </View>
      </View>

      <View className='menu-section'>
        <View className='menu-item'>
          <Text className='label'>我的记录</Text>
          <Text className='arrow'>›</Text>
        </View>
        <View className='menu-item'>
          <Text className='label'>分享给好友</Text>
          <Text className='arrow'>›</Text>
        </View>
        <View className='menu-item'>
          <Text className='label'>关于心镜Lab</Text>
          <Text className='arrow'>›</Text>
        </View>
      </View>

      <View className='vip-section'>
        <View className='vip-card'>
          <Text className='title'>解锁无限可能</Text>
          <Text className='desc'>
            解锁所有深度人格解析报告
          </Text>
          <Button className='vip-btn'>
            了解会员特权
          </Button>
        </View>
      </View>

      <View className='footer'>
        <Text className='footer-text'>
          本测试仅供娱乐参考，不作为医疗依据
        </Text>
      </View>

      <CustomTabBar current={2} />
    </View>
  )
}
