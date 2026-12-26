import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from './theme';
import type { Cafe } from './types';

interface FeaturedCarouselProps {
  items: Cafe[];
}

export default function FeaturedCarousel({ items }: FeaturedCarouselProps) {
  if (items.length === 0) return null;

  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      data={items}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <Pressable style={styles.card}>
          <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
          <View style={styles.rating}>
            <Text style={styles.ratingText}>★ {item.rating}</Text>
          </View>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    gap: space.sm,
  },
  card: {
    width: 180,
    height: 96,
    justifyContent: 'space-between',
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.brand,
  },
  name: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  rating: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.pill,
    backgroundColor: '#fff',
  },
  ratingText: {
    color: colors.star,
    fontWeight: '700',
  },
});
