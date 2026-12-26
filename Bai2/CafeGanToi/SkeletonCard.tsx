import { StyleSheet, View } from 'react-native';
import { radius, space } from './theme';

export default function SkeletonCard() {
  return (
    <View style={styles.card}>
      <View style={styles.avatar} />
      <View style={styles.content}>
        <View style={[styles.line, styles.title]} />
        <View style={[styles.line, styles.subtitle]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: '#fff',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: '#e2e5e9',
  },
  content: {
    flex: 1,
    gap: 8,
  },
  line: {
    height: 12,
    borderRadius: radius.pill,
    backgroundColor: '#e2e5e9',
  },
  title: {
    width: '70%',
  },
  subtitle: {
    width: '45%',
  },
});
