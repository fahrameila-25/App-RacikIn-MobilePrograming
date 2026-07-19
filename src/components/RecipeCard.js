import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, shadows, CATEGORIES } from '../theme/theme';

const PLACEHOLDER = 'https://placehold.co/300x220/EAEAE7/33401F?text=RacikIn';

export default function RecipeCard({ recipe, onPress, isFavorite, onToggleFavorite, style }) {
  // Find category styling
  const categoryItem = CATEGORIES.find(c => c.key === recipe.category);
  const categoryColor = categoryItem ? categoryItem.color : colors.primaryLight;
  const categoryLabel = categoryItem ? categoryItem.label : recipe.category;

  return (
    <TouchableOpacity style={[styles.card, style]} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: recipe.photo_url || PLACEHOLDER }} style={styles.image} />
        
        {/* Heart Favorite Button */}
        <TouchableOpacity 
          style={styles.heartBtn} 
          onPress={onToggleFavorite} 
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          activeOpacity={0.7}
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={16}
            color={isFavorite ? colors.heart : colors.white}
          />
        </TouchableOpacity>

        {/* Category Pill Overlay */}
        {categoryLabel && (
          <View style={[styles.categoryBadge, { backgroundColor: categoryColor + 'E6' }]}>
            <Text style={styles.categoryText}>{categoryLabel}</Text>
          </View>
        )}
      </View>

      <View style={styles.cardContent}>
        {/* Title */}
        <Text numberOfLines={1} style={styles.title}>{recipe.title}</Text>
        
        {/* Metadata Row: Rating & Cook Time */}
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons name="star" size={12} color="#F3C452" />
            <Text style={styles.metaText}>{recipe.rating || '4.5'}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={12} color={colors.textMuted} />
            <Text style={styles.metaText}>{recipe.duration_minutes || '20'} m</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    marginBottom: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.light,
  },
  imageContainer: {
    position: 'relative',
    height: 120,
    width: '100%',
  },
  image: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.surfaceMuted,
  },
  heartBtn: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: '#00000050',
    borderRadius: radius.pill,
    padding: 6,
    zIndex: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryBadge: {
    position: 'absolute',
    bottom: spacing.sm,
    left: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.xs,
  },
  categoryText: {
    fontSize: 9,
    fontWeight: '800',
    color: colors.text,
    textTransform: 'uppercase',
  },
  cardContent: {
    padding: spacing.sm,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  metaText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.textMuted,
  },
  divider: {
    width: 1,
    height: 10,
    backgroundColor: colors.border,
    marginHorizontal: spacing.sm,
  },
});

