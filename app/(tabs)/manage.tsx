import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FontAwesome6 } from '@expo/vector-icons';
import { PetActivity } from '../../types';
import ActivityCard from '../../components/ActivityCard';
import EmptyState from '../../components/EmptyState';

export default function ManageScreen() {
  const [data, setData] = useState<PetActivity[]>([]);

  const loadData = async () => {
    const jsonValue = await AsyncStorage.getItem('@pet_diary_data');
    if (jsonValue != null) {
      setData(JSON.parse(jsonValue).reverse()); // Show newest first
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const confirmDelete = (id: string) => {
    Alert.alert(
      "ยืนยันการลบ",
      "คุณต้องการลบรายการนี้ใช่ไหม?",
      [
        { text: "ยกเลิก", style: "cancel" },
        { text: "ลบ", style: "destructive", onPress: () => handleDelete(id) }
      ]
    );
  };

  const handleDelete = async (id: string) => {
    const newData = data.filter(item => item.id !== id);
    setData(newData);
    // Sort correctly before saving back if needed, but reverse() above was just for view
    // We should save the raw array structure we prefer. Let's just save newData reversed back to original order or just save as is.
    // Better: Filter the original source.
    const originalOrder = newData.slice().reverse(); 
    await AsyncStorage.setItem('@pet_diary_data', JSON.stringify(originalOrder));
  };

  const renderItem = ({ item }: { item: PetActivity }) => (
    <View style={styles.itemWrapper}>
      <View style={{ flex: 1 }}>
        <ActivityCard item={item} />
      </View>
      <TouchableOpacity 
        style={styles.deleteButton} 
        onPress={() => confirmDelete(item.id)}
      >
        <FontAwesome6 name="trash-can" size={20} color="#FFF" />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <FlatList
        data={data}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={<EmptyState message="ไม่มีประวัติกิจกรรม" />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F0',
  },
  listContent: {
    padding: 16,
  },
  itemWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  deleteButton: {
    backgroundColor: '#EF476F',
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
    marginBottom: 12, // Align with card margin
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
});