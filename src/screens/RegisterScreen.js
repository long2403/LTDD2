// RegisterScreen la trang tao tai khoan moi cho nguoi dung.
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Form dang ky nhan du lieu co ban va mo phong dang ky thanh cong.
export default function RegisterScreen({ onAuthenticated, onBackToLogin }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = () => {
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName || !trimmedEmail || !password.trim() || !confirmPassword.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    if (!trimmedEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    onAuthenticated({ name: trimmedName, email: trimmedEmail });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <Pressable onPress={onBackToLogin}><Text style={styles.back}>←  Back to sign in</Text></Pressable>
          <View style={styles.brandMark}><Text style={styles.brandDot}>C</Text></View>
          <Text style={styles.brandName}>EventHub</Text>
          <Text style={styles.heading}>Create your account</Text>
          <Text style={styles.subtitle}>Join the community and discover your next event.</Text>

          <View style={styles.form}>
            <Text style={styles.label}>Full name</Text>
            <TextInput value={fullName} onChangeText={(v) => { setFullName(v); if (error) setError(''); }} placeholder="Ashly Sajem" placeholderTextColor="#a3a6b4" style={styles.input} />
            <Text style={styles.label}>Email address</Text>
            <TextInput value={email} onChangeText={(v) => { setEmail(v); if (error) setError(''); }} placeholder="name@example.com" placeholderTextColor="#a3a6b4" keyboardType="email-address" autoCapitalize="none" style={styles.input} />
            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordRow}>
              <TextInput value={password} onChangeText={(v) => { setPassword(v); if (error) setError(''); }} placeholder="Create a password (min 6 chars)" placeholderTextColor="#a3a6b4" secureTextEntry={!showPassword} style={styles.passwordInput} />
              <Pressable onPress={() => setShowPassword((visible) => !visible)}><Text style={styles.showPassword}>{showPassword ? 'Hide' : 'Show'}</Text></Pressable>
            </View>
            <Text style={styles.label}>Confirm password</Text>
            <TextInput value={confirmPassword} onChangeText={(v) => { setConfirmPassword(v); if (error) setError(''); }} placeholder="Repeat your password" placeholderTextColor="#a3a6b4" secureTextEntry={!showPassword} style={styles.input} />
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
            <Pressable onPress={handleRegister} style={({ pressed }) => [styles.submitButton, pressed && styles.pressed]}>
              <Text style={styles.submitText}>Create account  →</Text>
            </Pressable>
          </View>
          <Text style={styles.footer}>Already have an account? <Text onPress={onBackToLogin} style={styles.link}>Sign in</Text></Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// Style rieng cho trang dang ky.
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fbfbfd' },
  container: { flex: 1 },
  scrollContent: { flexGrow: 1, paddingHorizontal: 25, paddingTop: 20, paddingBottom: 28 },
  back: { color: '#5965eb', fontSize: 13, fontWeight: '700', marginBottom: 18 },
  brandMark: { width: 35, height: 35, borderRadius: 18, backgroundColor: '#5965eb', alignItems: 'center', justifyContent: 'center', alignSelf: 'center' },
  brandDot: { color: '#fff', fontSize: 21, fontWeight: '800' },
  brandName: { color: '#303243', fontSize: 18, fontWeight: '800', textAlign: 'center', marginTop: 7 },
  heading: { color: '#1c1d2b', fontSize: 28, fontWeight: '800', textAlign: 'center', marginTop: 22 },
  subtitle: { color: '#858998', fontSize: 14, lineHeight: 21, textAlign: 'center', marginTop: 8, paddingHorizontal: 20 },
  form: { marginTop: 18 },
  label: { color: '#343646', fontSize: 13, fontWeight: '700', marginBottom: 7, marginTop: 10 },
  input: { height: 48, backgroundColor: '#fff', borderWidth: 1, borderColor: '#e9e9f0', borderRadius: 12, color: '#202134', paddingHorizontal: 15, fontSize: 14 },
  passwordRow: { height: 48, backgroundColor: '#fff', borderWidth: 1, borderColor: '#e9e9f0', borderRadius: 12, flexDirection: 'row', alignItems: 'center', paddingLeft: 15, paddingRight: 13 },
  passwordInput: { flex: 1, color: '#202134', fontSize: 14 },
  showPassword: { color: '#5965eb', fontSize: 12, fontWeight: '700' },
  errorText: { color: '#e25565', fontSize: 12, fontWeight: '600', marginTop: 10 },
  submitButton: { height: 50, borderRadius: 13, backgroundColor: '#5965eb', alignItems: 'center', justifyContent: 'center', marginTop: 20 },
  pressed: { opacity: 0.75 },
  submitText: { color: '#fff', fontSize: 14, fontWeight: '800' },
  footer: { color: '#858998', textAlign: 'center', fontSize: 13, marginTop: 22 },
  link: { color: '#5965eb', fontWeight: '800' },
});
