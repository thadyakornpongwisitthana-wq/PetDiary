export interface PetActivity {
  id: string;
  petName: string;
  activityType: 'Food' | 'Poop' | 'Grooming' | 'Vet' | 'Walk' | 'Sleep';
  note: string;
  imageUrl: string;
  date: string; // ISO String
}

export const ACTIVITY_CONFIG: Record<string, { label: string; icon: string; color: string }> = {
  Food: { label: 'อาหาร', icon: 'bowl-food', color: '#FFD166' }, // Pastel Yellow/Orange
  Poop: { label: 'ขับถ่าย', icon: 'poop', color: '#B5838D' }, // Muted Brown/Pink
  Grooming: { label: 'อาบน้ำ/ตัดขน', icon: 'pump-soap', color: '#A0C4FF' }, // Pastel Blue
  Vet: { label: 'หาหมอ/วัคซีน', icon: 'user-doctor', color: '#FF99C8' }, // Pastel Pink
  Walk: { label: 'เดินเล่น', icon: 'dog', color: '#06D6A0' }, // Pastel Green
  Sleep: { label: 'นอน', icon: 'moon', color: '#BDB2FF' }, // Pastel Purple
};

export interface SectionData {
  title: string;
  data: PetActivity[];
}