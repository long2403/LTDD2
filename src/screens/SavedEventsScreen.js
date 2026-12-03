// SavedEventsScreen hien thi cac su kien nguoi dung da luu.
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomBar } from '../components';
import { events } from '../data/events';

export default function SavedEventsScreen({ savedEvents, onToggleSaved, onNavigate, onOpenEvent, unreadCount = 0 }) {
  const items = events.filter((event) => savedEvents.includes(event.id));

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>Saved events</Text>
        {items.map((event) => (
          <Pressable key={event.id} onPress={() => onOpenEvent(event)} style={styles.card}>
            <Image source={event.image} style={styles.art} resizeMode="cover" />
            <View style={styles.info}>
              <Text style={styles.title}>{event.title}</Text>
              <Text style={styles.place}>{event.date}  ·  {event.place}</Text>
            </View>
            <Pressable onPress={() => onToggleSaved(event.id)} hitSlop={8}>
              <Image source={require('../../assets/icons/favorite.png')} style={styles.remove} />
            </Pressable>
          </Pressable>
        ))}
        {items.length === 0 && (
          <View style={styles.emptyWrap}>
            <Text style={styles.empty}>You have no saved events yet.</Text>
            <Pressable onPress={() => onNavigate('home')} style={styles.exploreButton}>
              <Text style={styles.exploreText}>Explore events</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
      <BottomBar active="saved" onNavigate={onNavigate} unreadCount={unreadCount} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fbfbfd' },
  container: { padding: 22, paddingBottom: 24 },
  heading: { color: '#1c1d2b', fontSize: 28, fontWeight: '800', marginBottom: 22 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 16, padding: 10, marginBottom: 12, borderWidth: 1, borderColor: '#f0f0f5' },
  art: { width: 65, height: 65, borderRadius: 13 },
  info: { flex: 1, paddingHorizontal: 12 },
  title: { color: '#272838', fontWeight: '800', fontSize: 14 },
  place: { color: '#9297a6', fontSize: 11, marginTop: 6 },
  remove: { width: 22, height: 22, tintColor: '#5965eb', margin: 8 },
  emptyWrap: { alignItems: 'center', marginTop: 40 },
  empty: { color: '#9297a6', textAlign: 'center', fontSize: 14 },
  exploreButton: { marginTop: 16, paddingHorizontal: 18, paddingVertical: 10, borderRadius: 12, backgroundColor: '#5965eb' },
  exploreText: { color: '#fff', fontSize: 13, fontWeight: '700' },
});
