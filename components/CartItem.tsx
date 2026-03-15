import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CartItem as CartItemType } from '@/context/CartContext';
import { useCart } from '@/context/CartContext';
import { Colors } from '@/constants/Colors';

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();
  const { product, quantity } = item;

  return (
    <View style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />
      <View style={styles.details}>
        <View style={styles.topRow}>
          <View style={styles.textArea}>
            <Text style={styles.category}>{product.category}</Text>
            <Text style={styles.name} numberOfLines={2}>
              {product.name}
            </Text>
            <Text style={styles.price}>₹{product.price.toLocaleString('en-IN')}</Text>
          </View>
          <TouchableOpacity onPress={() => removeFromCart(product.id)} style={styles.removeBtn}>
            <Ionicons name="close" size={18} color="#999" />
          </TouchableOpacity>
        </View>

        <View style={styles.qtyRow}>
          <TouchableOpacity
            onPress={() => updateQuantity(product.id, quantity - 1)}
            style={[styles.qtyBtn, quantity <= 1 && styles.qtyBtnDisabled]}
          >
            <Ionicons name="remove" size={16} color={quantity <= 1 ? '#ccc' : Colors.primary} />
          </TouchableOpacity>
          <Text style={styles.qtyText}>{quantity}</Text>
          <TouchableOpacity
            onPress={() => updateQuantity(product.id, quantity + 1)}
            style={styles.qtyBtn}
          >
            <Ionicons name="add" size={16} color={Colors.primary} />
          </TouchableOpacity>

          <Text style={styles.subtotal}>
            ₹{(product.price * quantity).toLocaleString('en-IN')}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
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
  image: {
    width: 100,
    height: 100,
    backgroundColor: '#F8F8F8',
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
    color: '#999',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    fontWeight: '500',
  },
  name: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1A1A2E',
    lineHeight: 18,
  },
  price: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A2E',
    marginTop: 2,
  },
  removeBtn: {
    padding: 2,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 8,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyBtnDisabled: {
    borderColor: '#F3F4F6',
  },
  qtyText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A2E',
    minWidth: 20,
    textAlign: 'center',
  },
  subtotal: {
    marginLeft: 'auto',
    fontSize: 13,
    fontWeight: '700',
    color: Colors.primary,
  },
});
