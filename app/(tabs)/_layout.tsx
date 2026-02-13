import { Tabs } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: '#FFD166' }, // Pastel Yellow/Orange header
        headerTitleStyle: { color: '#FFF', fontWeight: 'bold' },
        tabBarActiveTintColor: '#EF476F',
        tabBarInactiveTintColor: '#C7C7C7',
        tabBarStyle: {
          backgroundColor: '#FFF',
          borderTopWidth: 0,
          elevation: 10,
          height: 80,
          paddingBottom: 10,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'ภาพรวม',
          tabBarLabel: 'หน้าหลัก',
          tabBarIcon: ({ color }) => <FontAwesome6 name="house" size={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="add"
        options={{
          title: 'เพิ่มกิจกรรม',
          tabBarLabel: 'จดบันทึก',
          tabBarIcon: ({ color }) => <FontAwesome6 name="circle-plus" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="manage"
        options={{
          title: 'ประวัติ',
          tabBarLabel: 'ประวัติ/ลบ',
          tabBarIcon: ({ color }) => <FontAwesome6 name="list-ul" size={20} color={color} />,
        }}
      />
    </Tabs>
  );
}