// ProfileScreen hien thi thong tin ca nhan va cac thao tac tai khoan.
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomBar } from '../components';
import { getInitials } from '../utils/user';

const MENU_ITEMS = [
  { key: 'personalInfo', label: 'Personal information' },
  { key: 'myTickets', label: 'My tickets' },
  { key: 'settings', label: 'Settings' },
  { key: 'helpCenter', label: 'Help center' },
];

export default function ProfileScreen({
  onNavigate,
  onLogout,
  user,
  onUpdateUser,
  savedCount = 0,
  joinedCount = 0,
  unreadCount = 0,
}) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || 'Ashly Sajem');
  const [email, setEmail] = useState(user?.email || 'ashly@example.com');

  useEffect(() => {
    setName(user?.name || 'Ashly Sajem');
    setEmail(user?.email || 'ashly@example.com');
  }, [user?.name, user?.email]);

  const handleToggleEdit = () => {
    if (editing) {
      const nextName = name.trim() || 'Ashly Sajem';
      const nextEmail = email.trim() || 'ashly@example.com';
      onUpdateUser?.({ name: nextName, email: nextEmail });
    }
    setEditing((value) => !value);
  };

  const initials = getInitials(name);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>My profile</Text>
        <View style={styles.profileHeader}>
          <View style={styles.avatar}><Text style={styles.avatarText}>{initials}</Text></View>
          <View style={styles.profileInfo}>
            {editing ? (
              <>
                <TextInput value={name} onChangeText={setName} style={styles.editInput} placeholder="Full name" />
                <TextInput value={email} onChangeText={setEmail} style={styles.editInput} placeholder="Email" autoCapitalize="none" />
              </>
            ) : (
              <>
                <Text style={styles.name}>{name}</Text>
                <Text style={styles.email}>{email}</Text>
              </>
            )}
          </View>
          <Pressable onPress={handleToggleEdit} hitSlop={8}>
            <Text style={styles.edit}>{editing ? 'Save' : 'Edit'}</Text>
          </Pressable>
        </View>

        <View style={styles.stats}>
          <View>
            <Text style={styles.statNumber}>{String(savedCount).padStart(2, '0')}</Text>
            <Text style={styles.statLabel}>Saved events</Text>
          </View>
          <View>
            <Text style={styles.statNumber}>{String(joinedCount).padStart(2, '0')}</Text>
            <Text style={styles.statLabel}>Booked tickets</Text>
          </View>
          <View>
            <Text style={styles.statNumber}>{String(unreadCount).padStart(2, '0')}</Text>
            <Text style={styles.statLabel}>Unread alerts</Text>
          </View>
        </View>

        {MENU_ITEMS.map((item) => (
          <Pressable
            key={item.key}
            onPress={() => onNavigate(item.key)}
            style={({ pressed }) => [styles.menuRow, pressed && styles.pressed]}
          >
            <Text style={styles.menuText}>{item.label}</Text>
            <Text style={styles.arrow}>›</Text>
          </Pressable>
        ))}

        <Pressable onPress={onLogout} style={({ pressed }) => [styles.logout, pressed && styles.pressed]}>
          <Text style={styles.logoutText}>Log out</Text>
        </Pressable>
      </ScrollView>
      <BottomBar active="profile" onNavigate={onNavigate} unreadCount={unreadCount} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fbfbfd' },
  container: { padding: 22, paddingBottom: 24 },
  heading: { color: '#1c1d2b', fontSize: 28, fontWeight: '800', marginBottom: 25 },
  profileHeader: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 18, padding: 16, borderWidth: 1, borderColor: '#f0f0f5' },
  avatar: { width: 58, height: 58, borderRadius: 29, backgroundColor: '#d9e2ff', alignItems: 'center', justifyContent: 'center', marginRight: 13 },
  avatarText: { color: '#5965eb', fontSize: 18, fontWeight: '800' },
  profileInfo: { flex: 1 },
  name: { color: '#272838', fontSize: 16, fontWeight: '800' },
  email: { color: '#9297a6', fontSize: 12, marginTop: 4 },
  editInput: { color: '#272838', borderBottomWidth: 1, borderBottomColor: '#dfe0e8', paddingVertical: 2, marginBottom: 4 },
  edit: { color: '#5965eb', fontSize: 12, fontWeight: '800' },
  stats: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: '#fff', borderRadius: 16, paddingVertical: 17, marginVertical: 17, borderWidth: 1, borderColor: '#f0f0f5' },
  statNumber: { color: '#5965eb', fontSize: 18, fontWeight: '800', textAlign: 'center' },
  statLabel: { color: '#9297a6', fontSize: 10, marginTop: 4 },
  menuRow: { height: 54, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#f0f0f5', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15 },
  menuText: { color: '#3d3f50', fontSize: 14, fontWeight: '600' },
  arrow: { color: '#a3a6b2', fontSize: 24, marginLeft: 'auto' },
  logout: { marginTop: 24, height: 48, borderRadius: 12, borderWidth: 1, borderColor: '#ef6d7a', alignItems: 'center', justifyContent: 'center' },
  logoutText: { color: '#e25565', fontWeight: '800' },
  pressed: { opacity: 0.75 },
});
