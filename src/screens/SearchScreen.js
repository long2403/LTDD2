// SearchScreen cho phep tim kiem su kien theo tu khoa.
import { useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomBar } from '../components';
import { events as searchEvents } from '../data/events';

export default function SearchScreen({ onNavigate, onOpenEvent, unreadCount = 0 }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [place, setPlace] = useState('');
  const [date, setDate] = useState('');

  const results = useMemo(
    () =>
      searchEvents.filter(
        (event) =>
          event.title.toLowerCase().includes(query.toLowerCase().trim()) &&
          (category === 'All' || event.category === category) &&
          event.place.toLowerCase().includes(place.toLowerCase().trim()) &&
          event.date.includes(date.trim()),
      ),
    [query, category, place, date],
  );

  const hasFilters = Boolean(query || place || date || category !== 'All');

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <Text style={styles.heading}>Search events</Text>
          {hasFilters && (
            <Pressable onPress={() => { setQuery(''); setCategory('All'); setPlace(''); setDate(''); }}>
              <Text style={styles.clearText}>Clear</Text>
            </Pressable>
          )}
        </View>
        <View style={styles.searchBox}>
          <Image source={require('../../assets/icons/search.png')} style={styles.icon} />
          <TextInput value={query} onChangeText={setQuery} placeholder="Search by event name..." placeholderTextColor="#9297a6" style={styles.input} />
        </View>
        <View style={styles.filterRow}>
          <TextInput value={date} onChangeText={setDate} placeholder="Date (2026-12)" placeholderTextColor="#9297a6" style={styles.filterInput} />
          <TextInput value={place} onChangeText={setPlace} placeholder="Location" placeholderTextColor="#9297a6" style={styles.filterInput} />
        </View>
        <View style={styles.categories}>
          {['All', 'Music', 'Technology', 'Workshop'].map((item) => (
            <Pressable key={item} onPress={() => setCategory(item)} style={[styles.categoryButton, category === item && styles.categoryActive]}>
              <Text style={[styles.categoryText, category === item && styles.categoryTextActive]}>{item}</Text>
            </Pressable>
          ))}
        </View>
        <Text style={styles.resultLabel}>{results.length} results found</Text>
        {results.map((event) => (
          <Pressable key={event.id} onPress={() => onOpenEvent(event)} style={styles.resultCard}>
            <Image source={event.image} style={styles.eventImage} resizeMode="cover" />
            <View style={styles.resultInfo}>
              <Text style={styles.category}>{event.category}</Text>
              <Text style={styles.title}>{event.title}</Text>
              <View style={styles.placeRow}>
                <Image source={require('../../assets/icons/place.png')} style={styles.placeIcon} />
                <Text style={styles.place}>{event.place}  ·  {event.date}</Text>
              </View>
            </View>
            <Text style={styles.arrow}>›</Text>
          </Pressable>
        ))}
        {results.length === 0 && <Text style={styles.empty}>No matching events.</Text>}
      </ScrollView>
      <BottomBar active="search" onNavigate={onNavigate} unreadCount={unreadCount} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fbfbfd' },
  container: { padding: 22, paddingBottom: 24 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  heading: { color: '#1c1d2b', fontSize: 28, fontWeight: '800' },
  clearText: { color: '#5965eb', fontSize: 13, fontWeight: '700' },
  searchBox: { height: 54, borderRadius: 14, backgroundColor: '#fff', borderWidth: 1, borderColor: '#e9e9f0', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14 },
  icon: { width: 21, height: 21, tintColor: '#5965eb', marginRight: 9 },
  input: { flex: 1, color: '#202134', fontSize: 14 },
  filterRow: { flexDirection: 'row', gap: 8, marginTop: 10 },
  filterInput: { flex: 1, height: 42, backgroundColor: '#fff', borderRadius: 10, paddingHorizontal: 10, color: '#202134', fontSize: 12, borderWidth: 1, borderColor: '#e9e9f0' },
  categories: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 11, gap: 6 },
  categoryButton: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 16, backgroundColor: '#fff', borderWidth: 1, borderColor: '#e9e9f0' },
  categoryActive: { backgroundColor: '#5965eb', borderColor: '#5965eb' },
  categoryText: { color: '#747889', fontSize: 11, fontWeight: '600' },
  categoryTextActive: { color: '#fff' },
  resultLabel: { color: '#858998', fontSize: 13, marginVertical: 16 },
  resultCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 16, padding: 13, marginBottom: 12, borderWidth: 1, borderColor: '#f0f0f5' },
  eventImage: { width: 54, height: 54, borderRadius: 13 },
  resultInfo: { flex: 1, paddingHorizontal: 12 },
  category: { color: '#5965eb', fontSize: 10, fontWeight: '800' },
  title: { color: '#272838', fontSize: 14, fontWeight: '800', marginTop: 4 },
  placeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
  placeIcon: { width: 12, height: 12, tintColor: '#9599a8', marginRight: 3 },
  place: { color: '#9599a8', fontSize: 11 },
  arrow: { color: '#a3a6b2', fontSize: 25 },
  empty: { color: '#9297a6', textAlign: 'center', marginTop: 30 },
});
