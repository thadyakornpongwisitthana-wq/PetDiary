import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, SectionList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import { PetActivity, SectionData } from '../../types';
import ActivityCard from '../../components/ActivityCard';
import EmptyState from '../../components/EmptyState';

export default function DashboardScreen() {
  const [sections, setSections] = useState<SectionData[]>([]);
  const [totalActivities, setTotalActivities] = useState(0);

  const loadData = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem('@pet_diary_data');
      const data: PetActivity[] = jsonValue != null ? JSON.parse(jsonValue) : [];
      
      setTotalActivities(data.length);

      // Sort by Date Descending
      const sortedData = data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

      // Group by Date
      const grouped: Record<string, PetActivity[]> = {};
      sortedData.forEach(item => {
        const dateKey = new Date(item.date).toLocaleDateString('th-TH', {
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric'
        });
        
        // Simple logic for "Today" and "Yesterday"
        const itemDate = new Date(item.date).setHours(0,0,0,0);
        const today = new Date().setHours(0,0,0,0);
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        let title = dateKey;
        if (itemDate === today) title = "วันนี้";
        else if (itemDate === yesterday.getTime()) title = "เมื่อวาน";

        if (!grouped[title]) grouped[title] = [];
        grouped[title].push(item);
      });

      const sectionList: SectionData[] = Object.keys(grouped).map(key => ({
        title: key,
        data: grouped[key]
      }));

      setSections(sectionList);
    } catch (e) {
      console.error(e);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>กิจกรรมทั้งหมด</Text>
        <Text style={styles.summaryCount}>{totalActivities} รายการ</Text>
      </View>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ActivityCard item={item} />}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.sectionHeader}>{title}</Text>
        )}
        ListEmptyComponent={<EmptyState message="ยังไม่มีกิจกรรม บันทึกเลย!" />}
        contentContainerStyle={styles.listContent}
        stickySectionHeadersEnabled={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F0', // Creamy background
  },
  summaryCard: {
    backgroundColor: '#FFD166',
    padding: 20,
    margin: 16,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 4,
  },
  summaryTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  summaryCount: {
    color: '#FFF',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 4,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#118AB2',
    marginTop: 16,
    marginBottom: 8,
  },
});