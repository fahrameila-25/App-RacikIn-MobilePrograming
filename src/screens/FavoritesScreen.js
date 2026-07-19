import React from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl } from 'react-native';
import RecipeCard from '../components/RecipeCard';
import { useFavorites } from '../hooks/useFavorites';
import { colors, spacing, typography } from '../theme/theme';

export default function FavoritesScreen({ navigation }) {
  const { favorites, loading, isFavorite, toggleFavorite, refresh } = useFavorites();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Suka</Text>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={refresh} />}
        renderItem={({ item }) => (
          <RecipeCard
            recipe={item}
            isFavorite={isFavorite(item.id)}
            onToggleFavorite={() => toggleFavorite(item.id)}
            onPress={() => navigation.navigate('RecipeDetail', { recipeId: item.id })}
          />
        )}
        ListEmptyComponent={
          !loading && <Text style={styles.empty}>Belum ada resep favorit. Ketuk ikon hati di resep untuk menyimpannya.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.lg },
  title: { ...typography.heading, marginBottom: spacing.lg },
  empty: { ...typography.caption, textAlign: 'center', marginTop: spacing.xl, paddingHorizontal: spacing.lg },
});
