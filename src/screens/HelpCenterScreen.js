// HelpCenterScreen cung cap cau hoi thuong gap va kenh lien he ho tro.
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const FAQS = [
  {
    id: 1,
    question: 'How do I book tickets for an event?',
    answer: 'Open any event from Home, Search, or Calendar, tap "Get tickets", choose your ticket quantity, and confirm your booking.',
  },
  {
    id: 2,
    question: 'Where can I find my booked tickets?',
    answer: 'Go to Profile → My tickets to view your ticket codes, quantities, and booking details.',
  },
  {
    id: 3,
    question: 'Can I cancel a booking?',
    answer: 'Yes. Open Profile → My tickets and tap "Cancel" on the ticket you want to cancel.',
  },
  {
    id: 4,
    question: 'How do I save events for later?',
    answer: 'Tap the heart button on any event card or inside Event Details, then view them anytime in the Saved tab.',
  },
];

export default function HelpCenterScreen({ onBack }) {
  const [expandedId, setExpandedId] = useState(1);
  const [message, setMessage] = useState('');

  const handleSendSupport = () => {
    if (!message.trim()) {
      Alert.alert('Message required', 'Please describe your question before sending.');
      return;
    }
    setMessage('');
    Alert.alert('Support request sent', 'Thank you! Our EventHub support team will reply within 24 hours.');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Pressable onPress={onBack}><Text style={styles.back}>←  Back to profile</Text></Pressable>
        <Text style={styles.heading}>Help center</Text>
        <Text style={styles.subtitle}>Frequently asked questions and support.</Text>

        {FAQS.map((item) => {
          const isOpen = expandedId === item.id;
          return (
            <Pressable
              key={item.id}
              onPress={() => setExpandedId(isOpen ? null : item.id)}
              style={styles.faqCard}
            >
              <View style={styles.faqHeader}>
                <Text style={styles.faqQuestion}>{item.question}</Text>
                <Text style={styles.faqToggle}>{isOpen ? '−' : '+'}</Text>
              </View>
              {isOpen && <Text style={styles.faqAnswer}>{item.answer}</Text>}
            </Pressable>
          );
        })}

        <View style={styles.supportCard}>
          <Text style={styles.supportTitle}>Still need help?</Text>
          <TextInput
            value={message}
            onChangeText={setMessage}
            placeholder="Write a message to support..."
            placeholderTextColor="#a3a6b4"
            multiline
            style={styles.input}
          />
          <Pressable onPress={handleSendSupport} style={({ pressed }) => [styles.sendBtn, pressed && styles.pressed]}>
            <Text style={styles.sendText}>Send message</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fbfbfd' },
  container: { padding: 22, paddingBottom: 32 },
  back: { color: '#5965eb', fontWeight: '700', marginBottom: 18 },
  heading: { color: '#1c1d2b', fontSize: 28, fontWeight: '800' },
  subtitle: { color: '#858998', fontSize: 13, marginTop: 6, marginBottom: 20 },
  faqCard: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: '#f0f0f5' },
  faqHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  faqQuestion: { flex: 1, color: '#272838', fontSize: 14, fontWeight: '700', paddingRight: 10 },
  faqToggle: { color: '#5965eb', fontSize: 20, fontWeight: '700' },
  faqAnswer: { color: '#6b6f80', fontSize: 13, lineHeight: 19, marginTop: 10 },
  supportCard: { backgroundColor: '#fff', borderRadius: 18, padding: 18, marginTop: 12, borderWidth: 1, borderColor: '#f0f0f5' },
  supportTitle: { color: '#1c1d2b', fontSize: 16, fontWeight: '800', marginBottom: 12 },
  input: { height: 88, backgroundColor: '#fbfbfd', borderWidth: 1, borderColor: '#e9e9f0', borderRadius: 12, padding: 12, color: '#202134', fontSize: 14, textAlignVertical: 'top' },
  sendBtn: { height: 48, borderRadius: 12, backgroundColor: '#5965eb', alignItems: 'center', justifyContent: 'center', marginTop: 14 },
  pressed: { opacity: 0.75 },
  sendText: { color: '#fff', fontSize: 14, fontWeight: '800' },
});
