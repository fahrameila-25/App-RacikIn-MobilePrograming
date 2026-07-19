import React, { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../lib/supabase';
import { useFavorites } from '../hooks/useFavorites';
import { colors, spacing, typography, radius, shadows, CATEGORIES } from '../theme/theme';

const { width } = Dimensions.get('window');
const PLACEHOLDER = 'https://placehold.co/600x400/EAEAE7/33401F?text=RacikIn';

export default function RecipeDetailScreen({ route, navigation }) {
  const { recipeId } = route.params;
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('recipes').select('*').eq('id', recipeId).single();
      setRecipe(data);
      setLoading(false);
    })();
  }, [recipeId]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  if (!recipe) {
    return (
      <View style={styles.center}>
        <Text style={typography.body}>Resep tidak ditemukan.</Text>
      </View>
    );
  }

  // Find category styling
  const categoryItem = CATEGORIES.find(c => c.key === recipe.category);
  const categoryColor = categoryItem ? categoryItem.color : colors.primaryLight;
  const categoryLabel = categoryItem ? categoryItem.label : null;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: spacing.xl }} showsVerticalScrollIndicator={false}>
      {/* Header Image section */}
      <View style={styles.imageWrapper}>
        <Image source={{ uri: recipe.photo_url || PLACEHOLDER }} style={styles.image} />
        
        {/* Buttons Overlay */}
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()} activeOpacity={0.8}>
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.heartBtn} onPress={() => toggleFavorite(recipe.id)} activeOpacity={0.8}>
          <Ionicons
            name={isFavorite(recipe.id) ? 'heart' : 'heart-outline'}
            size={22}
            color={isFavorite(recipe.id) ? colors.heart : colors.text}
          />
        </TouchableOpacity>
      </View>

      {/* Content Sheet */}
      <View style={styles.contentSheet}>
        {/* Category Badge */}
        {categoryLabel && (
          <View style={[styles.categoryBadge, { backgroundColor: categoryColor }]}>
            <Text style={styles.categoryText}>{categoryLabel}</Text>
          </View>
        )}

        <Text style={styles.title}>{recipe.title}</Text>

        {/* Info Grid / Summary Chips */}
        <View style={styles.metaContainer}>
          <View style={styles.metaChip}>
            <Ionicons name="star" size={16} color="#F3C452" />
            <Text style={styles.metaLabel}>{recipe.rating || '4.5'}</Text>
            <Text style={styles.metaSubtitle}>Rating</Text>
          </View>
          <View style={styles.metaChip}>
            <Ionicons name="time-outline" size={16} color={colors.primary} />
            <Text style={styles.metaLabel}>{recipe.duration_minutes || '20'} m</Text>
            <Text style={styles.metaSubtitle}>Waktu</Text>
          </View>
          <View style={styles.metaChip}>
            <Ionicons name="restaurant-outline" size={16} color={colors.primary} />
            <Text style={styles.metaLabel}>{recipe.portions || '2'} Porsi</Text>
            <Text style={styles.metaSubtitle}>Sajian</Text>
          </View>
          <View style={styles.metaChip}>
            <Ionicons name="ribbon-outline" size={16} color={colors.primary} />
            <Text style={styles.metaLabel} numberOfLines={1}>{recipe.difficulty || 'Mudah'}</Text>
            <Text style={styles.metaSubtitle}>Tingkat</Text>
          </View>
        </View>

        {/* Ingredients Section */}
        <Text style={styles.sectionTitle}>Bahan-Bahan</Text>
        <View style={styles.sectionCard}>
          {recipe.ingredients?.map((item, idx) => (
            <View key={idx} style={styles.ingredientRow}>
              <View style={styles.bulletDot} />
              <Text style={styles.ingredientText}>{item}</Text>
            </View>
          ))}
        </View>

        {/* Seasonings Section */}
        {recipe.seasonings?.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Bumbu Tambahan</Text>
            <View style={styles.sectionCard}>
              {recipe.seasonings.map((item, idx) => (
                <View key={idx} style={styles.ingredientRow}>
                  <View style={[styles.bulletDot, { backgroundColor: colors.accentOrange }]} />
                  <Text style={styles.ingredientText}>{item}</Text>
                </View>
              ))}
            </View>
          </>
        )}

        {/* Steps Section */}
        <Text style={styles.sectionTitle}>Cara Membuat</Text>
        {recipe.steps?.map((step, idx) => (
          <View key={idx} style={styles.stepRow}>
            <View style={styles.stepBadge}>
              <Text style={styles.stepBadgeText}>{idx + 1}</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  imageWrapper: { position: 'relative', width: width, height: 280 },
  image: { width: '100%', height: '100%', resizeMode: 'cover' },
  backBtn: {
    position: 'absolute', top: 44, left: spacing.lg,
    backgroundColor: '#FFFFFFCC', borderRadius: radius.pill, padding: spacing.sm,
    ...shadows.light,
  },
  heartBtn: {
    position: 'absolute', top: 44, right: spacing.lg,
    backgroundColor: '#FFFFFFCC', borderRadius: radius.pill, padding: spacing.sm,
    ...shadows.light,
  },
  contentSheet: {
    marginTop: -30,
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.lg * 1.5,
    borderTopRightRadius: radius.lg * 1.5,
    padding: spacing.lg,
    minHeight: 500,
    ...shadows.heavy,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    marginBottom: spacing.sm,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.text,
    textTransform: 'uppercase',
  },
  title: {
    ...typography.heading,
    fontSize: 26,
    color: colors.text,
    marginBottom: spacing.md,
  },
  metaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.xs,
    marginBottom: spacing.lg,
  },
  metaChip: {
    flex: 1,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  metaLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text,
    marginTop: 4,
  },
  metaSubtitle: {
    fontSize: 9,
    color: colors.textMuted,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginTop: 2,
  },
  sectionTitle: { 
    ...typography.subheading, 
    fontSize: 18, 
    fontWeight: '800',
    color: colors.primary,
    marginTop: spacing.md, 
    marginBottom: spacing.sm 
  },
  sectionCard: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
    marginRight: spacing.sm,
  },
  ingredientText: {
    ...typography.body,
    color: colors.text,
    flex: 1,
  },
  stepRow: {
    flexDirection: 'row',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  stepBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBadgeText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 13,
  },
  stepContent: {
    flex: 1,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.sm,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  stepText: {
    ...typography.body,
    color: colors.text,
    lineHeight: 22,
  },
});

