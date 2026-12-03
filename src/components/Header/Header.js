// Header la component cu duoc giu lai de minh hoa cach tach giao dien.
import { View, Text } from 'react-native';
import styles from './styles';

// Component hien tieu de chao mung tai man hinh doc lap.
export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to</Text>
      <Text style={styles.title}>React Native</Text>
    </View>
  );
}
