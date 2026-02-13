import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import { PetActivity, ACTIVITY_CONFIG } from '../types';

interface Props {
  item: PetActivity;
}

export default function ActivityCard({ item }: Props) {
  const config = ACTIVITY_CONFIG[item.activityType] || ACTIVITY_CONFIG.Food;
  const dateObj = new Date(item.date);
  const timeString = dateObj.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });

  return (
    <View style={styles.card}>
      {/* Top Section: Icon + Text info */}
      <View style={styles.topSection}>
        <View style={[styles.iconContainer, { backgroundColor: config.color }]}>
          <FontAwesome6 name={config.icon} size={24} color="#FFF" />
        </View>
        
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.petName}>{item.petName}</Text>
            <Text style={styles.time}>{timeString}</Text>
          </View>
          
          <Text style={styles.activityLabel}>{config.label}</Text>
          {item.note ? <Text style={styles.note}>{item.note}</Text> : null}
        </View>
      </View>

      {/* Bottom Section: Large Image Preview */}
      {item.imageUrl ? (
        <Image 
          source={{ uri: item.imageUrl }} 
          style={styles.bigImage} 
          resizeMode="cover"
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    borderRadius: 20, // More rounded
    padding: 16,
    marginBottom: 16,
    shadowColor: '#EF476F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden', // Keeps image inside rounded corners
  },
  topSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingTop: 4, // Align slightly with icon
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  petName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  time: {
    fontSize: 14,
    color: '#888',
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    overflow: 'hidden',
  },
  activityLabel: {
    fontSize: 16,
    color: '#EF476F',
    fontWeight: '600',
    marginBottom: 4,
  },
  note: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  bigImage: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    marginTop: 16,
    backgroundColor: '#F5F5F5',
  },
});