// ForgotPasswordScreen mo phong quy trinh lay lai mat khau qua so dien thoai.
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Ba buoc cua quy trinh: phone -> otp -> reset.
export default function ForgotPasswordScreen({ onBackToLogin }) {
  const [step, setStep] = useState('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const sendOtp = () => {
    if (phone.trim().length < 6) {
      setError('Please enter a valid phone number.');
      return;
    }
    setError('');
    setNotice('');
    setStep('otp');
  };

  const resendOtp = () => {
    setError('');
    setNotice(`A new verification code was sent to ${phone.trim() || 'your phone'}.`);
  };

  const verifyOtp = () => {
    if (otp.trim().length < 4) {
      setError('Please enter at least 4 digits for the verification code.');
      return;
    }
    setError('');
    setNotice('');
    setStep('reset');
  };

  const resetPassword = () => {
    if (newPassword.trim().length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    Alert.alert('Password updated', 'Your password has been reset. Please sign in again.', [
      { text: 'Sign in', onPress: onBackToLogin },
    ]);
  };

  const stepTitle = step === 'phone' ? 'Forgot password?' : step === 'otp' ? 'Verify your number' : 'Reset password';
  const stepSubtitle = step === 'phone' ? 'Enter your phone number and we will send you a verification code.' : step === 'otp' ? `We sent a 4-digit code to ${phone || 'your phone number'}.` : 'Create a new password for your EventHub account.';

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <Pressable onPress={onBackToLogin}><Text style={styles.back}>←  Back to sign in</Text></Pressable>
          <View style={styles.brandMark}><Text style={styles.brandDot}>C</Text></View>
          <Text style={styles.brandName}>EventHub</Text>
          <Text style={styles.heading}>{stepTitle}</Text>
          <Text style={styles.subtitle}>{stepSubtitle}</Text>
          <View style={styles.progress}>
            <View style={[styles.progressStep, styles.progressDone]} />
            <View style={[styles.progressStep, step !== 'phone' && styles.progressDone]} />
            <View style={[styles.progressStep, step === 'reset' && styles.progressDone]} />
          </View>

          <View style={styles.form}>
            {step === 'phone' && <>
              <Text style={styles.label}>Phone number</Text>
              <TextInput value={phone} onChangeText={(v) => { setPhone(v); if (error) setError(''); }} placeholder="+84 912 345 678" placeholderTextColor="#a3a6b4" keyboardType="phone-pad" style={styles.input} />
              {error ? <Text style={styles.errorText}>{error}</Text> : null}
              <Pressable onPress={sendOtp} style={({ pressed }) => [styles.submitButton, pressed && styles.pressed]}>
                <Text style={styles.submitText}>Send verification code  →</Text>
              </Pressable>
            </>}
            {step === 'otp' && <>
              <Text style={styles.label}>Verification code</Text>
              <TextInput value={otp} onChangeText={(v) => { setOtp(v); if (error) setError(''); }} placeholder="Enter 4-digit OTP" placeholderTextColor="#a3a6b4" keyboardType="number-pad" maxLength={6} style={[styles.input, styles.otpInput]} />
              {error ? <Text style={styles.errorText}>{error}</Text> : null}
              {notice ? <Text style={styles.noticeText}>{notice}</Text> : null}
              <View style={styles.resendRow}>
                <Text style={styles.resend}>Did not receive the code? </Text>
                <Pressable onPress={resendOtp}><Text style={styles.link}>Resend</Text></Pressable>
              </View>
              <Pressable onPress={verifyOtp} style={({ pressed }) => [styles.submitButton, pressed && styles.pressed]}>
                <Text style={styles.submitText}>Verify code  →</Text>
              </Pressable>
            </>}
            {step === 'reset' && <>
              <Text style={styles.label}>New password</Text>
              <View style={styles.passwordRow}>
                <TextInput value={newPassword} onChangeText={(v) => { setNewPassword(v); if (error) setError(''); }} placeholder="Enter new password" placeholderTextColor="#a3a6b4" secureTextEntry={!showPassword} style={styles.passwordInput} />
                <Pressable onPress={() => setShowPassword((visible) => !visible)}><Text style={styles.link}>{showPassword ? 'Hide' : 'Show'}</Text></Pressable>
              </View>
              <Text style={styles.label}>Confirm new password</Text>
              <TextInput value={confirmPassword} onChangeText={(v) => { setConfirmPassword(v); if (error) setError(''); }} placeholder="Repeat new password" placeholderTextColor="#a3a6b4" secureTextEntry={!showPassword} style={styles.input} />
              {error ? <Text style={styles.errorText}>{error}</Text> : null}
              <Pressable onPress={resetPassword} style={({ pressed }) => [styles.submitButton, pressed && styles.pressed]}>
                <Text style={styles.submitText}>Reset password  →</Text>
              </Pressable>
            </>}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// Style cua ba buoc xac thuc va dat lai mat khau.
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fbfbfd' },
  container: { flex: 1 },
  scrollContent: { flexGrow: 1, paddingHorizontal: 25, paddingTop: 20, paddingBottom: 28 },
  back: { color: '#5965eb', fontSize: 13, fontWeight: '700', marginBottom: 18 },
  brandMark: { width: 35, height: 35, borderRadius: 18, backgroundColor: '#5965eb', alignItems: 'center', justifyContent: 'center', alignSelf: 'center' },
  brandDot: { color: '#fff', fontSize: 21, fontWeight: '800' },
  brandName: { color: '#303243', fontSize: 18, fontWeight: '800', textAlign: 'center', marginTop: 7 },
  heading: { color: '#1c1d2b', fontSize: 28, fontWeight: '800', textAlign: 'center', marginTop: 32 },
  subtitle: { color: '#858998', fontSize: 14, lineHeight: 21, textAlign: 'center', marginTop: 8, paddingHorizontal: 16 },
  progress: { flexDirection: 'row', gap: 6, marginTop: 25 },
  progressStep: { flex: 1, height: 4, borderRadius: 2, backgroundColor: '#e6e7ef' },
  progressDone: { backgroundColor: '#5965eb' },
  form: { marginTop: 25 },
  label: { color: '#343646', fontSize: 13, fontWeight: '700', marginBottom: 8, marginTop: 13 },
  input: { height: 52, backgroundColor: '#fff', borderWidth: 1, borderColor: '#e9e9f0', borderRadius: 12, color: '#202134', paddingHorizontal: 15, fontSize: 14 },
  otpInput: { letterSpacing: 7, textAlign: 'center', fontSize: 19, fontWeight: '800' },
  passwordRow: { height: 52, backgroundColor: '#fff', borderWidth: 1, borderColor: '#e9e9f0', borderRadius: 12, flexDirection: 'row', alignItems: 'center', paddingLeft: 15, paddingRight: 13 },
  passwordInput: { flex: 1, color: '#202134', fontSize: 14 },
  errorText: { color: '#e25565', fontSize: 12, fontWeight: '600', marginTop: 10 },
  noticeText: { color: '#2b9348', fontSize: 12, fontWeight: '600', marginTop: 10, textAlign: 'center' },
  submitButton: { height: 52, borderRadius: 13, backgroundColor: '#5965eb', alignItems: 'center', justifyContent: 'center', marginTop: 22 },
  pressed: { opacity: 0.75 },
  submitText: { color: '#fff', fontSize: 14, fontWeight: '800' },
  resendRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 17 },
  resend: { color: '#858998', fontSize: 12 },
  link: { color: '#5965eb', fontWeight: '800', fontSize: 12 },
});
