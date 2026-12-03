// StyleSheet tach phan giao dien khoi logic cua Section.
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
    padding: 12,
    borderWidth: 3,
    borderColor: '#ff0066',
  },
  title: { fontSize: 20, fontWeight: 'bold', color: '#111111' },
  content: { marginTop: 6, fontSize: 15, lineHeight: 21, color: '#555555' },
  actions: { flexDirection: 'row', gap: 8, marginTop: 12 },
  button: { paddingVertical: 8, paddingHorizontal: 10, backgroundColor: '#111111' },
  pressed: { opacity: 0.6 },
  buttonText: { color: '#ffffff', fontWeight: '600' },
});

export default styles;
