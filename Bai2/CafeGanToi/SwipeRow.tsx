import { useRef } from 'react';
import type { ReactNode } from 'react';
import { Animated, PanResponder, StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from './theme';

const THRESHOLD = -90;

interface SwipeRowProps {
  onDelete: () => void;
  children: ReactNode;
}

// Swipe left past THRESHOLD to delete the row
export default function SwipeRow({ onDelete, children }: SwipeRowProps) {
  const x = useRef(new Animated.Value(0)).current;
  const deleteRef = useRef(onDelete);
  deleteRef.current = onDelete;

  const pan = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 8 && Math.abs(g.dx) > Math.abs(g.dy),
      onPanResponderMove: (_, g) => x.setValue(Math.min(g.dx, 0)),
      onPanResponderRelease: (_, g) => {
        if (g.dx < THRESHOLD) {
          Animated.timing(x, { toValue: -500, duration: 180, useNativeDriver: true }).start(() =>
            deleteRef.current()
          );
        } else {
          Animated.spring(x, { toValue: 0, useNativeDriver: true }).start();
        }
      },
    })
  ).current;

  return (
    <View style={styles.wrap}>
      <View style={styles.bg}>
        <Text style={styles.deleteText}>Xóa</Text>
      </View>
      <Animated.View style={{ transform: [{ translateX: x }] }} {...pan.panHandlers}>
        {children}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'relative', overflow: 'hidden', borderRadius: radius.card },
  bg: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: space.lg,
  },
  deleteText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
