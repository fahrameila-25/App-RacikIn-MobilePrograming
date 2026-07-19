import { useState, useCallback, useEffect } from 'react';
import { supabase } from '../lib/supabase';

// Helper to convert base64 to ArrayBuffer (safer and faster in React Native)
function decodeBase64ToArrayBuffer(base64String) {
  const binaryString = atob(base64String);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}

export function useRecipes(category = null) {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRecipes = useCallback(async () => {
    setLoading(true);
    setError(null);
    let query = supabase.from('recipes').select('*').order('created_at', { ascending: false });
    if (category) query = query.eq('category', category);
    const { data, error: err } = await query;
    if (err) setError(err.message);
    else setRecipes(data ?? []);
    setLoading(false);
  }, [category]);

  useEffect(() => {
    fetchRecipes();
  }, [fetchRecipes]);

  // Tambah resep baru. photoUri opsional: uri lokal hasil image picker.
  const addRecipe = useCallback(async (recipe, photoFile) => {
    const { data: userData } = await supabase.auth.getUser();
    const userId = userData?.user?.id;
    if (!userId) throw new Error('Anda harus login untuk menambah resep.');

    let photo_url = null;
    if (photoFile) {
      const fileExt = photoFile.uri.split('.').pop();
      const fileName = `${userId}/${Date.now()}.${fileExt}`;
      
      let fileBody;
      if (photoFile.base64) {
        // Jalur utama: decode Base64 string ke ArrayBuffer (100% aman di Android)
        fileBody = decodeBase64ToArrayBuffer(photoFile.base64);
      } else {
        // Jalur cadangan: baca via XMLHttpRequest jika base64 kosong
        fileBody = await new Promise((resolve, reject) => {
          const xhr = new XMLHttpRequest();
          xhr.onload = function () {
            resolve(xhr.response);
          };
          xhr.onerror = function (e) {
            reject(new Error('Network request failed: Gagal membaca file foto lokal.'));
          };
          xhr.responseType = 'blob';
          xhr.open('GET', photoFile.uri, true);
          xhr.send(null);
        });
      }

      const { error: uploadError } = await supabase.storage
        .from('recipe-photos')
        .upload(fileName, fileBody, { contentType: photoFile.mimeType ?? 'image/jpeg' });
      if (uploadError) throw uploadError;
      const { data: publicUrlData } = supabase.storage.from('recipe-photos').getPublicUrl(fileName);
      photo_url = publicUrlData.publicUrl;
    }

    const { error: insertError } = await supabase.from('recipes').insert({
      ...recipe,
      user_id: userId,
      photo_url,
    });
    if (insertError) throw insertError;
    await fetchRecipes();
  }, [fetchRecipes]);

  const updateRecipe = useCallback(async (id, updates) => {
    const { error: updateError } = await supabase.from('recipes').update(updates).eq('id', id);
    if (updateError) throw updateError;
    await fetchRecipes();
  }, [fetchRecipes]);

  const deleteRecipe = useCallback(async (id) => {
    const { error: deleteError } = await supabase.from('recipes').delete().eq('id', id);
    if (deleteError) throw deleteError;
    await fetchRecipes();
  }, [fetchRecipes]);

  return { recipes, loading, error, refresh: fetchRecipes, addRecipe, updateRecipe, deleteRecipe };
}
