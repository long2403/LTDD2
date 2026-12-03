// CalendarScreen gom cac su kien theo ngay de nguoi dung theo doi lich.
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomBar } from '../components';
import { events } from '../data/events';

export default function CalendarScreen({ onNavigate, onOpenEvent, bookedTickets = [], unreadCount = 0 }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>Calendar</Text>
        <Text style={styles.month}>December 2026</Text>
        {events.map((event) => {
          const ticketCount = bookedTickets
            .filter((ticket) => ticket.eventId === event.id)
            .reduce((sum, ticket) => sum + ticket.quantity, 0);

          return (
            <Pressable key={event.id} onPress={() => onOpenEvent(event)} style={styles.row}>
              <View style={styles.dateBox}>
                <Text style={styles.date}>{event.date.slice(8)}</Text>
                <Text style={styles.day}>{event.date.slice(5, 7) === '12' ? 'DEC' : ''}</Text>
              </View>
              <View style={styles.info}>
                <Text style={styles.title}>{event.title}</Text>
                <Text style={styles.meta}>{event.time}  ·  {event.place}</Text>
                {ticketCount > 0 && (
                  <View style={styles.bookedTag}>
                    <Text style={styles.bookedTagText}>Booked · {ticketCount} ticket{ticketCount > 1 ? 's' : ''}</Text>
                  </View>
                )}
              </View>
              <Text style={styles.arrow}>›</Text>
            </Pressable>
          );
        })}
      </ScrollView>
      <BottomBar active="calendar" onNavigate={onNavigate} unreadCount={unreadCount} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fbfbfd' },
  container: { padding: 22, paddingBottom: 24 },
  heading: { color: '#1c1d2b', fontSize: 28, fontWeight: '800' },
  month: { color: '#5965eb', fontWeight: '700', marginVertical: 20 },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 16, padding: 12, marginBottom: 12, borderWidth: 1, borderColor: '#f0f0f5' },
  dateBox: { width: 53, height: 58, borderRadius: 12, backgroundColor: '#edf0ff', alignItems: 'center', justifyContent: 'center' },
  date: { color: '#5965eb', fontSize: 20, fontWeight: '800' },
  day: { color: '#5965eb', fontSize: 10, fontWeight: '800' },
  info: { flex: 1, paddingHorizontal: 12 },
  title: { color: '#272838', fontWeight: '800', fontSize: 14 },
  meta: { color: '#9297a6', fontSize: 11, marginTop: 6 },
  bookedTag: { alignSelf: 'flex-start', marginTop: 7, backgroundColor: '#e9f8f4', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  bookedTagText: { color: '#1b8a5a', fontSize: 10, fontWeight: '800' },
  arrow: { color: '#a3a6b2', fontSize: 24 },
});
