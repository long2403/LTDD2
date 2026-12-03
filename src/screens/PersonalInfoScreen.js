// PersonalInfoScreen cho phep nguoi dung cap nhat thong tin ca nhan chi tiet.
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PersonalInfoScreen({ user, onSave, onBack }) {
  const [name, setName] = useState(user?.name || 'Ashly Sajem');
  const [email, setEmail] = useState(user?.email || 'ashly@example.com');
  const [phone, setPhone] = useState(user?.phone || '+84 912 345 678');
  const [city, setCity] = useState(user?.city || 'Ho Chi Minh City');
  const [bio, setBio] = useState(user?.bio || 'Music & tech event enthusiast.');
  const [error, setError] = useState('');

  const handleSave = () => {
    if (!name.trim() || !email.trim()) {
      setError('Full name and email address are required.');
      return;
    }
    if (!email.trim().includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    onSave({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      city: city.trim(),
      bio: bio.trim(),
    });
    Alert.alert('Saved', 'Your personal information has been updated.', [{ text: 'OK', onPress: onBack }]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <Pressable onPress={onBack}><Text style={styles.back}>←  Back to profile</Text></Pressable>
          <Text style={styles.heading}>Personal information</Text>
          <Text style={styles.subtitle}>Manage your account details and contact preferences.</Text>

          <View style={styles.card}>
            <Text style={styles.label}>Full name</Text>
            <TextInput value={name} onChangeText={(v) => { setName(v); if (error) setError(''); }} style={styles.input} placeholder="Full name" placeholderTextColor="#a3a6b4" />

            <Text style={styles.label}>Email address</Text>
            <TextInput value={email} onChangeText={(v) => { setEmail(v); if (error) setError(''); }} style={styles.input} placeholder="name@example.com" placeholderTextColor="#a3a6b4" keyboardType="email-address" autoCapitalize="none" />

            <Text style={styles.label}>Phone number</Text>
            <TextInput value={phone} onChangeText={setPhone} style={styles.input} placeholder="+84 ..." placeholderTextColor="#a3a6b4" keyboardType="phone-pad" />

            <Text style={styles.label}>City</Text>
            <TextInput value={city} onChangeText={setCity} style={styles.input} placeholder="Your city" placeholderTextColor="#a3a6b4" />

            <Text style={styles.label}>Bio</Text>
            <TextInput value={bio} onChangeText={setBio} style={[styles.input, styles.bioInput]} placeholder="Tell us about your interests" placeholderTextColor="#a3a6b4" multiline />

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <Pressable onPress={handleSave} style={({ pressed }) => [styles.saveButton, pressed && styles.pressed]}>
              <Text style={styles.saveText}>Save changes</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fbfbfd' },
  flex: { flex: 1 },
  container: { padding: 22, paddingBottom: 32 },
  back: { color: '#5965eb', fontWeight: '700', marginBottom: 18 },
  heading: { color: '#1c1d2b', fontSize: 28, fontWeight: '800' },
  subtitle: { color: '#858998', fontSize: 13, marginTop: 6, marginBottom: 20 },
  card: { backgroundColor: '#fff', borderRadius: 18, padding: 18, borderWidth: 1, borderColor: '#f0f0f5' },
  label: { color: '#343646', fontSize: 12, fontWeight: '700', marginBottom: 6, marginTop: 12 },
  input: { height: 48, backgroundColor: '#fbfbfd', borderWidth: 1, borderColor: '#e9e9f0', borderRadius: 12, color: '#202134', paddingHorizontal: 14, fontSize: 14 },
  bioInput: { height: 84, textAlignVertical: 'top', paddingTop: 12 },
  errorText: { color: '#e25565', fontSize: 12, fontWeight: '600', marginTop: 12 },
  saveButton: { height: 50, borderRadius: 13, backgroundColor: '#5965eb', alignItems: 'center', justifyContent: 'center', marginTop: 22 },
  pressed: { opacity: 0.75 },
  saveText: { color: '#fff', fontSize: 14, fontWeight: '800' },
});
