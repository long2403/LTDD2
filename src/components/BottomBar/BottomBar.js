import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

const TABS = [
  ['home', require('../../../assets/icons/home.png'), 'Home'],
  ['search', require('../../../assets/icons/search.png'), 'Search'],
  ['notifications', require('../../../assets/icons/notifications.png'), 'Alerts'],
  ['calendar', require('../../../assets/icons/calendar.png'), 'Calendar'],
  ['saved', require('../../../assets/icons/favorite-outline.png'), 'Saved'],
  ['profile', require('../../../assets/icons/profile.png'), 'Profile'],
];

/**
 * Shared 6-tab bottom navigation bar used across all main EventHub screens.
 */
export default function BottomBar({ active, onNavigate, unreadCount = 0 }) {
  return (
    <View style={styles.bottomBar}>
      {TABS.map(([key, icon, label]) => {
        const isActive = active === key;
        return (
          <Pressable
            key={key}
            accessibilityRole="button"
            accessibilityLabel={label}
            onPress={() => onNavigate(key)}
            style={({ pressed }) => [styles.tabButton, pressed && styles.pressed]}
          >
            <View style={styles.iconWrap}>
              <Image source={icon} style={[styles.navIcon, { tintColor: isActive ? '#5965eb' : '#a3a6b2' }]} />
              {key === 'notifications' && unreadCount > 0 && <View style={styles.badge} />}
            </View>
            <Text style={[styles.navLabel, isActive && styles.navActive]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bottomBar: {
    height: 72,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#eeeef4',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
  },
  pressed: { opacity: 0.65 },
  iconWrap: { position: 'relative' },
  navIcon: { width: 23, height: 23 },
  navLabel: { color: '#a3a6b2', fontSize: 10, lineHeight: 14, textAlign: 'center', marginTop: 2 },
  navActive: { color: '#5965eb', fontWeight: '800' },
  badge: {
    position: 'absolute',
    top: 0,
    right: -5,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#e25565',
  },
});
