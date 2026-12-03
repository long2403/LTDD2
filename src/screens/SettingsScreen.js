// SettingsScreen quan ly tuy chon thong bao, nhac lich va du lieu ung dung.
import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SettingsScreen({ settings, onChangeSettings, onClearSaved, onBack }) {
  const toggleSetting = (key) => {
    onChangeSettings({ ...settings, [key]: !settings[key] });
  };

  const handleClearSaved = () => {
    Alert.alert('Clear saved events', 'Remove all events from your saved list?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear all',
        style: 'destructive',
        onPress: () => {
          onClearSaved();
          Alert.alert('Done', 'Saved events list cleared.');
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Pressable onPress={onBack}><Text style={styles.back}>←  Back to profile</Text></Pressable>
        <Text style={styles.heading}>Settings</Text>
        <Text style={styles.subtitle}>Customize alerts and app preferences.</Text>

        <View style={styles.card}>
          <SettingToggle
            title="Push notifications"
            description="Receive alerts about upcoming and recommended events."
            value={settings.pushNotifications}
            onToggle={() => toggleSetting('pushNotifications')}
          />
          <SettingToggle
            title="Event reminders"
            description="Remind me 24 hours before a booked event starts."
            value={settings.eventReminders}
            onToggle={() => toggleSetting('eventReminders')}
          />
          <SettingToggle
            title="Email digest"
            description="Weekly summary of popular events near you."
            value={settings.emailUpdates}
            onToggle={() => toggleSetting('emailUpdates')}
            isLast
          />
        </View>

        <View style={styles.card}>
          <Pressable onPress={handleClearSaved} style={styles.actionRow}>
            <Text style={styles.dangerText}>Clear all saved events</Text>
            <Text style={styles.arrow}>›</Text>
          </Pressable>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>EventHub Mobile</Text>
          <Text style={styles.infoText}>Version 1.0.0 · Expo SDK 58</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function SettingToggle({ title, description, value, onToggle, isLast = false }) {
  return (
    <View style={[styles.toggleRow, !isLast && styles.rowBorder]}>
      <View style={styles.toggleCopy}>
        <Text style={styles.toggleTitle}>{title}</Text>
        <Text style={styles.toggleDesc}>{description}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: '#dfe0e8', true: '#aeb5ff' }}
        thumbColor={value ? '#5965eb' : '#f4f4f8'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fbfbfd' },
  container: { padding: 22, paddingBottom: 32 },
  back: { color: '#5965eb', fontWeight: '700', marginBottom: 18 },
  heading: { color: '#1c1d2b', fontSize: 28, fontWeight: '800' },
  subtitle: { color: '#858998', fontSize: 13, marginTop: 6, marginBottom: 20 },
  card: { backgroundColor: '#fff', borderRadius: 18, paddingHorizontal: 16, marginBottom: 16, borderWidth: 1, borderColor: '#f0f0f5' },
  toggleRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: '#f0f0f5' },
  toggleCopy: { flex: 1, paddingRight: 12 },
  toggleTitle: { color: '#272838', fontSize: 14, fontWeight: '700' },
  toggleDesc: { color: '#858998', fontSize: 12, marginTop: 3, lineHeight: 17 },
  actionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 16 },
  dangerText: { color: '#e25565', fontSize: 14, fontWeight: '700' },
  arrow: { color: '#a3a6b2', fontSize: 22 },
  infoBox: { alignItems: 'center', marginTop: 12 },
  infoTitle: { color: '#343646', fontSize: 13, fontWeight: '700' },
  infoText: { color: '#9297a6', fontSize: 12, marginTop: 4 },
});
