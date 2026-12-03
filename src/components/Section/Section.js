// useState quan ly noi dung an/hien; useEffect theo doi vong doi component.
import { useEffect, useState } from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import styles from './styles';

export default function Section({ title, content, backgroundColor = '#ffffff', order }) {
  // State boolean quyet dinh co hien phan noi dung hay khong.
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    console.log(`Section "${title}" đã được hiển thị`);
    return () => {
      console.log(`Section "${title}" đã bị gỡ khỏi giao diện`);
    };
  }, [title]);

  // Hien hop thoai khi nguoi dung bam vao phan tieu de hoac nut thong bao.
  const handlePress = () => {
    Alert.alert(
      'Thông báo',
      `Bạn đã click vào ${title} - ${content}`
    );
  };

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Pressable
        onPress={handlePress}
        style={({ pressed }) => pressed && styles.pressed}
      >
        <Text style={styles.title}>
          Section {order}: {title}
        </Text>
        {isVisible && (
          <Text style={styles.content}>{content}</Text>
        )}
      </Pressable>
      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          onPress={() => setIsVisible((visible) => !visible)}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Text style={styles.buttonText}>
            {isVisible ? 'Ẩn nội dung' : 'Hiện nội dung'}
          </Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={handlePress}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Text style={styles.buttonText}>Thông báo</Text>
        </Pressable>
      </View>
    </View>
  );
}
