import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';
import { Colors } from '@/constants/Colors';
import { useRouter } from 'expo-router';
import { Product } from '@/data/products';

export default function WishlistScreen() {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart, isInCart } = useCart();
  const router = useRouter();

  if (items.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
        <Ionicons name="heart-outline" size={72} color={Colors.border} />
        <Text style={styles.emptyTitle}>No favourites yet</Text>
        <Text style={styles.emptySubtitle}>Tap the heart icon on any product to save it</Text>
        <TouchableOpacity style={styles.shopBtn} onPress={() => router.push('/')}>
          <Text style={styles.shopBtnText}>Explore Products</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const renderItem = ({ item }: { item: Product }) => {
    const inCart = isInCart(item.id);
    const discount = item.originalPrice
      ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)
      : null;

    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.9}
        onPress={() => router.push(`/product/${item.id}`)}
      >
        <View style={styles.imageWrapper}>
          <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" />
          {discount && (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>{discount}% OFF</Text>
            </View>
          )}
        </View>

        <View style={styles.details}>
          <View style={styles.topRow}>
            <View style={styles.textArea}>
              <Text style={styles.category}>{item.category}</Text>
              <Text style={styles.name} numberOfLines={2}>
                {item.name}
              </Text>
              <View style={styles.ratingRow}>
                <Ionicons name="star" size={11} color="#F59E0B" />
                <Text style={styles.ratingText}>{item.rating}</Text>
                <Text style={styles.reviewText}>({item.reviewCount})</Text>
              </View>
            </View>
            <TouchableOpacity onPress={() => removeFromWishlist(item.id)} style={styles.removeBtn}>
              <Ionicons name="heart" size={22} color="#E53935" />
            </TouchableOpacity>
          </View>

          <View style={styles.bottomRow}>
            <View>
              <Text style={styles.price}>₹{item.price.toLocaleString('en-IN')}</Text>
              {item.originalPrice && (
                <Text style={styles.originalPrice}>
                  ₹{item.originalPrice.toLocaleString('en-IN')}
                </Text>
              )}
            </View>

            <TouchableOpacity
              style={[styles.cartBtn, inCart && styles.cartBtnActive]}
              onPress={() => item.inStock && addToCart(item)}
              disabled={!item.inStock}
            >
              <Ionicons
                name={inCart ? 'checkmark' : 'bag-add-outline'}
                size={15}
                color={inCart ? '#fff' : Colors.primary}
              />
              <Text style={[styles.cartBtnText, inCart && styles.cartBtnTextActive]}>
                {!item.inStock ? 'Out of Stock' : inCart ? 'In Cart' : 'Add to Cart'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      <View style={styles.header}>
        <Text style={styles.title}>Wishlist</Text>
        <Text style={styles.count}>{items.length} {items.length === 1 ? 'item' : 'items'}</Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  count: {
    fontSize: 14,
    color: Colors.textMuted,
    fontWeight: '500',
  },
  list: {
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 24,
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    paddingBottom: 80,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.textMuted,
    textAlign: 'center',
    paddingHorizontal: 32,
  },
  shopBtn: {
    marginTop: 8,
    paddingHorizontal: 28,
    paddingVertical: 14,
    backgroundColor: Colors.primary,
    borderRadius: 14,
  },
  shopBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  imageWrapper: {
    width: 110,
    height: 130,
    backgroundColor: '#F8F8F8',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  discountBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: '#E53935',
    borderRadius: 5,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  discountText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '700',
  },
  details: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    gap: 8,
  },
  textArea: {
    flex: 1,
    gap: 2,
  },
  category: {
    fontSize: 10,
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    fontWeight: '500',
  },
  name: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textPrimary,
    lineHeight: 18,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 2,
  },
  ratingText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  reviewText: {
    fontSize: 10,
    color: Colors.textMuted,
  },
  removeBtn: {
    padding: 2,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  originalPrice: {
    fontSize: 11,
    color: Colors.textMuted,
    textDecorationLine: 'line-through',
  },
  cartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  cartBtnActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  cartBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
  },
  cartBtnTextActive: {
    color: '#fff',
  },
});
