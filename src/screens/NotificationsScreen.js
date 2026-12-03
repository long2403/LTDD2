// NotificationsScreen hien thi cac thong bao lien quan den tai khoan va su kien.
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomBar } from '../components';

export default function NotificationsScreen({ onNavigate, notifications = [], onMarkAllRead, onPressNotification }) {
  const unreadCount = notifications.filter((item) => item.unread).length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.heading}>Notifications</Text>
          <Pressable onPress={onMarkAllRead} disabled={unreadCount === 0}>
            <Text style={[styles.markRead, unreadCount === 0 && styles.markReadDisabled]}>Mark all read</Text>
          </Pressable>
        </View>
        {notifications.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => onPressNotification?.(item)}
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
          >
            <View style={[styles.dot, !item.unread && styles.readDot]} />
            <View style={styles.info}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.message}>{item.message}</Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
          </Pressable>
        ))}
        {notifications.length === 0 && <Text style={styles.empty}>You have no notifications.</Text>}
      </ScrollView>
      <BottomBar active="notifications" onNavigate={onNavigate} unreadCount={unreadCount} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fbfbfd' },
  container: { padding: 22, paddingBottom: 24 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 },
  heading: { color: '#1c1d2b', fontSize: 28, fontWeight: '800' },
  markRead: { color: '#5965eb', fontSize: 12, fontWeight: '700' },
  markReadDisabled: { color: '#b4b7c4' },
  card: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 16, padding: 15, marginBottom: 12, borderWidth: 1, borderColor: '#f0f0f5' },
  pressed: { opacity: 0.75 },
  dot: { width: 9, height: 9, borderRadius: 5, backgroundColor: '#5965eb', marginTop: 5, marginRight: 12 },
  readDot: { backgroundColor: '#dfe0e8' },
  info: { flex: 1 },
  title: { color: '#272838', fontWeight: '800', fontSize: 14 },
  message: { color: '#858998', fontSize: 12, lineHeight: 18, marginTop: 5 },
  time: { color: '#b0b2be', fontSize: 11, marginTop: 8 },
  empty: { color: '#9297a6', textAlign: 'center', marginTop: 30 },
});
