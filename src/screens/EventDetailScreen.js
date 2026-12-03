// EventDetailScreen hien thi thong tin chi tiet va thao tac dat ve.
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function EventDetailScreen({ event, isSaved, onToggleSaved, onBook, onBack }) {
  if (!event) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Pressable onPress={onBack}><Text style={styles.back}>←  Back</Text></Pressable>
          <Text style={styles.missing}>Event not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Pressable onPress={onBack}><Text style={styles.back}>←  Back</Text></Pressable>
        <Image source={event.image} style={styles.hero} resizeMode="cover" />
        <Text style={styles.category}>{event.category}</Text>
        <Text style={styles.title}>{event.title}</Text>
        <View style={styles.metaRow}>
          <Image source={require('../../assets/icons/access-time.png')} style={styles.metaIcon} />
          <Text style={styles.meta}>{event.date} at {event.time}</Text>
        </View>
        <View style={styles.metaRow}>
          <Image source={require('../../assets/icons/place.png')} style={styles.metaIcon} />
          <Text style={styles.meta}>{event.place}</Text>
        </View>
        <Text style={styles.description}>{event.description}</Text>
        <View style={styles.actions}>
          <Pressable onPress={() => onToggleSaved(event.id)} style={styles.saveButton}>
            <View style={styles.saveContent}>
              <Image
                source={isSaved ? require('../../assets/icons/favorite.png') : require('../../assets/icons/favorite-outline.png')}
                style={styles.actionIcon}
              />
              <Text style={styles.saveText}>{isSaved ? 'Saved' : 'Save event'}</Text>
            </View>
          </Pressable>
          <Pressable onPress={onBook} style={styles.ticketButton}>
            <Text style={styles.ticketText}>Get tickets</Text>
          </Pressable>
        </View>
        <Text style={styles.infoTitle}>About this event</Text>
        <Text style={styles.body}>
          Join the EventHub community for a carefully curated experience. Your ticket includes access to the event venue and all scheduled activities.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fbfbfd' },
  container: { padding: 22, paddingBottom: 32 },
  back: { color: '#5965eb', fontWeight: '700', marginBottom: 18 },
  missing: { color: '#858998', fontSize: 15, marginTop: 20 },
  hero: { width: '100%', height: 220, borderRadius: 22 },
  category: { color: '#5965eb', fontSize: 11, fontWeight: '800', marginTop: 24 },
  title: { color: '#1c1d2b', fontSize: 28, lineHeight: 34, fontWeight: '800', marginTop: 8 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  metaIcon: { width: 16, height: 16, tintColor: '#858998', marginRight: 7 },
  meta: { color: '#858998', fontSize: 13 },
  description: { color: '#55586a', fontSize: 15, lineHeight: 23, marginTop: 24 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 25 },
  saveButton: { flex: 1, height: 50, borderRadius: 13, borderWidth: 1, borderColor: '#5965eb', alignItems: 'center', justifyContent: 'center' },
  saveContent: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  actionIcon: { width: 17, height: 17, tintColor: '#5965eb' },
  saveText: { color: '#5965eb', fontWeight: '800' },
  ticketButton: { flex: 1, height: 50, borderRadius: 13, backgroundColor: '#5965eb', alignItems: 'center', justifyContent: 'center' },
  ticketText: { color: '#fff', fontWeight: '800' },
  infoTitle: { color: '#272838', fontSize: 18, fontWeight: '800', marginTop: 32 },
  body: { color: '#858998', lineHeight: 21, marginTop: 9 },
});
