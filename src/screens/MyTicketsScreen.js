// MyTicketsScreen hien thi danh sach ve da dat va trang thai ve.
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { events } from '../data/events';

export default function MyTicketsScreen({ tickets = [], onCancelTicket, onOpenEvent, onExplore, onBack }) {
  const handleCancel = (ticket) => {
    Alert.alert('Cancel ticket', `Cancel booking ${ticket.code} for ${ticket.title}?`, [
      { text: 'Keep ticket', style: 'cancel' },
      { text: 'Cancel booking', style: 'destructive', onPress: () => onCancelTicket(ticket.id) },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Pressable onPress={onBack}><Text style={styles.back}>←  Back to profile</Text></Pressable>
        <Text style={styles.heading}>My tickets</Text>
        <Text style={styles.subtitle}>Present your ticket code at the venue entrance.</Text>

        {tickets.map((ticket) => {
          const event = events.find((item) => item.id === ticket.eventId);
          return (
            <View key={ticket.id} style={styles.ticketCard}>
              <View style={styles.ticketTop}>
                <View style={[styles.badgeIcon, { backgroundColor: event?.color || '#edf0ff' }]}>
                  {event?.image && <Image source={event.image} style={styles.eventImage} resizeMode="cover" />}
                </View>
                <View style={styles.ticketInfo}>
                  <Text style={styles.code}>{ticket.code}</Text>
                  <Text style={styles.title}>{ticket.title}</Text>
                  <Text style={styles.meta}>{ticket.date}  ·  {ticket.time}  ·  {ticket.place}</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.ticketBottom}>
                <View>
                  <Text style={styles.qtyLabel}>Quantity: {ticket.quantity} ticket{ticket.quantity > 1 ? 's' : ''}</Text>
                  <Text style={styles.totalPrice}>Total paid: ${ticket.total}</Text>
                </View>
                <View style={styles.actions}>
                  {event && (
                    <Pressable onPress={() => onOpenEvent(event)} style={styles.detailBtn}>
                      <Text style={styles.detailBtnText}>Details</Text>
                    </Pressable>
                  )}
                  <Pressable onPress={() => handleCancel(ticket)} style={styles.cancelBtn}>
                    <Text style={styles.cancelBtnText}>Cancel</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          );
        })}

        {tickets.length === 0 && (
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyTitle}>No tickets booked yet</Text>
            <Text style={styles.emptyText}>Browse upcoming events and book your first ticket.</Text>
            <Pressable onPress={onExplore} style={styles.exploreBtn}>
              <Text style={styles.exploreText}>Discover events</Text>
            </Pressable>
          </View>
        )}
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
  ticketCard: { backgroundColor: '#fff', borderRadius: 18, padding: 16, marginBottom: 14, borderWidth: 1, borderColor: '#f0f0f5' },
  ticketTop: { flexDirection: 'row', alignItems: 'center' },
  badgeIcon: { width: 56, height: 56, borderRadius: 14, overflow: 'hidden' },
  eventImage: { width: '100%', height: '100%' },
  ticketInfo: { flex: 1, marginLeft: 12 },
  code: { color: '#5965eb', fontSize: 11, fontWeight: '800', letterSpacing: 0.6 },
  title: { color: '#272838', fontSize: 15, fontWeight: '800', marginTop: 3 },
  meta: { color: '#9297a6', fontSize: 11, marginTop: 4 },
  divider: { height: 1, backgroundColor: '#f0f0f5', marginVertical: 14 },
  ticketBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  qtyLabel: { color: '#55586a', fontSize: 12, fontWeight: '600' },
  totalPrice: { color: '#1c1d2b', fontSize: 14, fontWeight: '800', marginTop: 2 },
  actions: { flexDirection: 'row', gap: 8 },
  detailBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, backgroundColor: '#edf0ff' },
  detailBtnText: { color: '#5965eb', fontSize: 12, fontWeight: '700' },
  cancelBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, borderWidth: 1, borderColor: '#ef6d7a' },
  cancelBtnText: { color: '#e25565', fontSize: 12, fontWeight: '700' },
  emptyWrap: { alignItems: 'center', marginTop: 48, paddingHorizontal: 20 },
  emptyTitle: { color: '#272838', fontSize: 17, fontWeight: '800' },
  emptyText: { color: '#9297a6', fontSize: 13, textAlign: 'center', marginTop: 6 },
  exploreBtn: { marginTop: 18, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 12, backgroundColor: '#5965eb' },
  exploreText: { color: '#fff', fontSize: 13, fontWeight: '800' },
});
