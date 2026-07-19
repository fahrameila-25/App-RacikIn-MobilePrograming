import { useState, useCallback, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useState(new Set());
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = useCallback(async () => {
    setLoading(true);
    const { data: userData } = await supabase.auth.getUser();
    const userId = userData?.user?.id;
    if (!userId) {
      setFavorites([]);
      setFavoriteIds(new Set());
      setLoading(false);
      return;
    }
    const { data, error } = await supabase
      .from('favorites')
      .select('recipe_id, recipes(*)')
      .eq('user_id', userId);
    if (!error && data) {
      setFavorites(data.map((row) => row.recipes).filter(Boolean));
      setFavoriteIds(new Set(data.map((row) => row.recipe_id)));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchFavorites();
  }, [fetchFavorites]);

  const toggleFavorite = useCallback(async (recipeId) => {
    const { data: userData } = await supabase.auth.getUser();
    const userId = userData?.user?.id;
    if (!userId) throw new Error('Anda harus login untuk menyimpan favorit.');

    if (favoriteIds.has(recipeId)) {
      await supabase.from('favorites').delete().eq('user_id', userId).eq('recipe_id', recipeId);
    } else {
      await supabase.from('favorites').insert({ user_id: userId, recipe_id: recipeId });
    }
    await fetchFavorites();
  }, [favoriteIds, fetchFavorites]);

  const isFavorite = useCallback((recipeId) => favoriteIds.has(recipeId), [favoriteIds]);

  return { favorites, favoriteIds, loading, toggleFavorite, isFavorite, refresh: fetchFavorites };
}
