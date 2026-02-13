import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Platform, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DateTimePicker from '@react-native-community/datetimepicker';
import { FontAwesome6 } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { ACTIVITY_CONFIG, PetActivity } from '../../types';

export default function AddScreen() {
  const router = useRouter();
  
  // Form State
  const [petName, setPetName] = useState('');
  const [note, setNote] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  const handleSave = async () => {
    if (!petName || !selectedType) {
      Alert.alert('ข้อมูลไม่ครบ', 'กรุณาระบุชื่อน้องและเลือกประเภทกิจกรรม');
      return;
    }

    const newActivity: PetActivity = {
      id: Date.now().toString(),
      petName,
      activityType: selectedType as any,
      note,
      imageUrl,
      date: date.toISOString(),
    };

    try {
      const existingData = await AsyncStorage.getItem('@pet_diary_data');
      const data = existingData ? JSON.parse(existingData) : [];
      data.push(newActivity);
      await AsyncStorage.setItem('@pet_diary_data', JSON.stringify(data));

      // Auto Reset
      setPetName('');
      setNote('');
      setImageUrl('');
      setSelectedType(null);
      setDate(new Date());

      // Navigate back
      router.replace('/(tabs)'); 
    } catch (e) {
      Alert.alert('Error', 'Failed to save data');
    }
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    // 1. Immediately hide picker on Android
    if (Platform.OS === 'android') {
        setShowPicker(false);
    }

    // 2. Only update if the user actually selected a date (type === 'set')
    // If they cancelled/dismissed, event.type will be 'dismissed' and we do nothing.
    if (event.type === 'set' && selectedDate) {
        setDate(selectedDate);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Type Grid */}
        <Text style={styles.label}>เลือกกิจกรรม</Text>
        <View style={styles.gridContainer}>
          {Object.entries(ACTIVITY_CONFIG).map(([key, config]) => (
            <TouchableOpacity
              key={key}
              style={[
                styles.gridItem,
                selectedType === key && { backgroundColor: config.color, borderColor: config.color }
              ]}
              onPress={() => setSelectedType(key)}
            >
              <FontAwesome6 
                name={config.icon} 
                size={28} 
                color={selectedType === key ? '#FFF' : config.color} 
              />
              <Text style={[
                styles.gridLabel,
                selectedType === key && { color: '#FFF' }
              ]}>{config.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Inputs */}
        <Text style={styles.label}>ชื่อน้อง (Pet Name)</Text>
        <TextInput
          style={styles.input}
          placeholder="เช่น มอมแมม, ถุงทอง..."
          value={petName}
          onChangeText={setPetName}
        />

        <Text style={styles.label}>วันที่ (Date Only)</Text>
        <View style={styles.dateRow}>
           {Platform.OS === 'android' && (
               <TouchableOpacity onPress={() => setShowPicker(true)} style={styles.dateButton}>
                   <Text style={styles.dateButtonText}>
                       {date.toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' })}
                   </Text>
               </TouchableOpacity>
           )}
           
           {/* iOS shows picker inline or only when showPicker is true depending on preference, 
               but usually we render it directly or use a modal. 
               For this fix, we keep the conditional rendering consistent. */}
           {(showPicker || Platform.OS === 'ios') && (
            <DateTimePicker
              testID="dateTimePicker"
              value={date}
              mode="date" 
              display="default"
              onChange={onDateChange}
              style={{ alignSelf: 'flex-start' }}
              locale="th-TH"
            />
          )}
        </View>

        <Text style={styles.label}>บันทึกเพิ่มเติม (Note)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="รายละเอียดเพิ่มเติม..."
          value={note}
          onChangeText={setNote}
          multiline
        />

        <Text style={styles.label}>รูปภาพ URL (Optional)</Text>
        <TextInput
          style={styles.input}
          placeholder="https://example.com/image.jpg"
          value={imageUrl}
          onChangeText={setImageUrl}
          autoCapitalize="none"
        />

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>บันทึกข้อมูล</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F0',
  },
  scrollContent: {
    padding: 16, // ปรับ Padding รวมให้น้อยลงเพื่อให้ดูไม่ห่าง
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4, 
    marginTop: 4, // **จุดสำคัญ:** ลดจาก 12 เหลือ 4 (ดึงหัวข้อขึ้นไป)
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 0, // **จุดสำคัญ:** ให้ Grid ไม่มีขอบล่างเกินความจำเป็น
  },
  gridItem: {
    width: '31%',
    aspectRatio: 1,
    backgroundColor: '#FFF',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8, // **จุดสำคัญ:** ลดช่องว่างระหว่างแถวปุ่มลง
    borderWidth: 2,
    borderColor: '#EEE',
  },
  gridLabel: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '600',
    color: '#888',
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#FFF',
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    fontSize: 16,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  dateRow: {
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  dateButton: {
      backgroundColor: '#FFF',
      padding: 10,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: '#E0E0E0',
      width: '100%',
  },
  dateButtonText: {
      fontSize: 16,
      color: '#333'
  },
  saveButton: {
    backgroundColor: '#06D6A0',
    padding: 16,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 20,
    shadowColor: '#06D6A0',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 5,
  },
  saveButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});