import React, { useState, useMemo } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet, RefreshControl, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import CategoryChip from '../components/CategoryChip';
import RecipeCard from '../components/RecipeCard';
import { useRecipes } from '../hooks/useRecipes';
import { useFavorites } from '../hooks/useFavorites';
import { colors, spacing, typography, radius, shadows, CATEGORIES } from '../theme/theme';

export default function HomeScreen({ navigation }) {
  const [search, setSearch] = useState('');
  const { recipes, loading, refresh } = useRecipes();
  const { isFavorite, toggleFavorite } = useFavorites();

  const filtered = useMemo(
    () => recipes.filter((r) => r.title.toLowerCase().includes(search.toLowerCase())),
    [recipes, search]
  );

  return (
    <SafeAreaView style={styles.safeContainer} edges={['top', 'left', 'right']}>
      <View style={styles.container}>
        {/* Profile Header */}
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.subGreeting}>Halo, Chef 👋</Text>
            <Text style={styles.greeting}>Mau masak apa hari ini?</Text>
          </View>
          <TouchableOpacity
            style={styles.avatarBtn}
            onPress={() => navigation.navigate('Profil')}
          >
            <Ionicons name="person" size={20} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Search & Filter Bar */}
        <View style={styles.searchBarRow}>
          <View style={styles.searchBox}>
            <Ionicons name="search" size={18} color={colors.textMuted} />
            <TextInput
              style={styles.searchInput}
              placeholder="Cari Resep..."
              placeholderTextColor={colors.textMuted}
              value={search}
              onChangeText={setSearch}
            />
          </View>
          <TouchableOpacity style={styles.filterBtn} activeOpacity={0.8}>
            <Ionicons name="options-outline" size={20} color={colors.white} />
          </TouchableOpacity>
        </View>

        {/* Main List */}
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          refreshControl={<RefreshControl refreshing={loading} onRefresh={refresh} colors={[colors.primary]} />}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <>
              {/* Category section */}
              <Text style={styles.sectionLabel}>Kategori Resep</Text>
              <FlatList
                data={CATEGORIES}
                keyExtractor={(item) => item.key}
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.chipsRow}
                contentContainerStyle={{ paddingRight: spacing.lg }}
                renderItem={({ item }) => (
                  <CategoryChip
                    label={item.label}
                    color={item.color}
                    onPress={() => navigation.navigate('Category', { category: item.key, label: item.label })}
                  />
                )}
              />
              <Text style={styles.sectionLabel}>Rekomendasi Terpopuler</Text>
            </>
          }
          renderItem={({ item }) => (
            <RecipeCard
              recipe={item}
              isFavorite={isFavorite(item.id)}
              onToggleFavorite={() => toggleFavorite(item.id)}
              onPress={() => navigation.navigate('RecipeDetail', { recipeId: item.id })}
            />
          )}
          ListEmptyComponent={
            !loading && (
              <View style={styles.emptyContainer}>
                <Ionicons name="restaurant-outline" size={48} color={colors.textMuted} style={{ marginBottom: spacing.sm }} />
                <Text style={styles.empty}>Belum ada resep. Yuk tambahkan resep pertamamu!</Text>
              </View>
            )
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, paddingHorizontal: spacing.lg },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  subGreeting: {
    ...typography.caption,
    fontSize: 13,
    fontWeight: '600',
    color: colors.textMuted,
  },
  greeting: {
    ...typography.heading,
    fontSize: 22,
    color: colors.primary,
    marginTop: 2,
  },
  avatarBtn: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.light,
  },
  searchBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    height: 48,
    flex: 1,
    ...shadows.light,
  },
  searchInput: { marginLeft: spacing.sm, flex: 1, fontSize: 14, color: colors.text },
  filterBtn: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.light,
  },
  sectionLabel: {
    ...typography.subheading,
    color: colors.text,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: spacing.sm,
    marginTop: spacing.sm
  },
  chipsRow: { marginBottom: spacing.md, flexGrow: 0 },
  listContainer: {
    paddingBottom: 110, // Avoid overlapping with floating Tab Bar
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xl * 2,
    paddingHorizontal: spacing.xl,
  },
  empty: {
    ...typography.body,
    textAlign: 'center',
    color: colors.textMuted,
    lineHeight: 20
  },
});

