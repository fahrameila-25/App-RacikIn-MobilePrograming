import React, { useEffect, useState } from 'react';
import { View, Text, Image, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';
import { useFavorites } from '../hooks/useFavorites';
import { colors, spacing, typography, radius, shadows } from '../theme/theme';

export default function ProfileScreen({ navigation }) {
  const { user, signOut } = useAuth();
  const { favorites } = useFavorites();
  const [myRecipes, setMyRecipes] = useState([]);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    (async () => {
      if (!user) return;
      const { data: profileData } = await supabase.from('profiles').select('*').eq('id', user.id).single();
      setProfile(profileData);
      const { data: recipeData } = await supabase.from('recipes').select('*').eq('user_id', user.id);
      setMyRecipes(recipeData ?? []);
    })();
  }, [user]);

  const userName = profile?.full_name || user?.email || 'Koki RacikIn';
  const userInitial = userName.charAt(0).toUpperCase();

  return (
    <SafeAreaView style={styles.safeContainer} edges={['top', 'left', 'right']}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Profil Saya</Text>
          <TouchableOpacity onPress={signOut} style={styles.logoutBtn} activeOpacity={0.8}>
            <Ionicons name="log-out-outline" size={20} color={colors.heart} />
          </TouchableOpacity>
        </View>

        {/* Profile Card Header */}
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{userInitial}</Text>
          </View>
          <Text style={styles.name}>{userName}</Text>
          <Text style={styles.emailText}>{user?.email}</Text>
        </View>

        {/* Statistics Card */}
        <View style={styles.statsCard}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{myRecipes.length}</Text>
            <Text style={styles.statLabel}>Resep Saya</Text>
          </View>
          <View style={styles.verticalDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{favorites.length}</Text>
            <Text style={styles.statLabel}>Disukai</Text>
          </View>
          <View style={styles.verticalDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Pengikut</Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>Koleksi Resep Anda</Text>

        {/* User Recipe Grid */}
        <FlatList
          data={myRecipes}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.recipeThumb}
              onPress={() => navigation.navigate('RecipeDetail', { recipeId: item.id })}
              activeOpacity={0.85}
            >
              <Image
                source={{ uri: item.photo_url || 'https://placehold.co/200x150/EAEAE7/33401F?text=RacikIn' }}
                style={styles.thumbImage}
              />
              <View style={styles.thumbOverlay}>
                <Text style={styles.thumbTitle} numberOfLines={1}>{item.title}</Text>
              </View>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="folder-open-outline" size={44} color={colors.textMuted} style={{ marginBottom: spacing.sm }} />
              <Text style={styles.empty}>Anda belum mengunggah resep apapun.</Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, paddingHorizontal: spacing.lg },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginTop: spacing.sm,
    paddingBottom: spacing.md,
    marginBottom: spacing.md 
  },
  title: { 
    ...typography.subheading,
    fontSize: 20,
    fontWeight: '800',
    color: colors.primary,
  },
  logoutBtn: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: '#FCECEC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileSection: { 
    alignItems: 'center', 
    marginBottom: spacing.lg 
  },
  avatar: {
    width: 80, 
    height: 80, 
    borderRadius: 40, 
    backgroundColor: colors.primary,
    alignItems: 'center', 
    justifyContent: 'center', 
    marginBottom: spacing.sm,
    borderWidth: 3,
    borderColor: colors.white,
    ...shadows.medium,
  },
  avatarText: {
    color: colors.white,
    fontSize: 28,
    fontWeight: 'bold',
  },
  name: { 
    ...typography.subheading,
    fontSize: 18,
    color: colors.text,
  },
  emailText: {
    ...typography.caption,
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 2,
  },
  statsCard: { 
    flexDirection: 'row', 
    justifyContent: 'space-around', 
    backgroundColor: colors.surface,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.lg,
    ...shadows.light,
  },
  statBox: { alignItems: 'center', flex: 1 },
  statNumber: { 
    fontSize: 18,
    fontWeight: '800',
    color: colors.primary 
  },
  statLabel: { 
    ...typography.caption,
    fontSize: 11,
    marginTop: 2,
  },
  verticalDivider: {
    width: 1,
    height: 24,
    backgroundColor: colors.border,
    alignSelf: 'center',
  },
  sectionLabel: { 
    ...typography.subheading, 
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
    marginBottom: spacing.sm 
  },
  listContainer: {
    paddingBottom: 110, // offset for floating tab bar
  },
  recipeThumb: { 
    width: '48%', 
    height: 110,
    marginBottom: spacing.md,
    borderRadius: radius.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.light,
  },
  thumbImage: { width: '100%', height: '100%', backgroundColor: colors.surfaceMuted },
  thumbOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#00000080',
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  thumbTitle: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '700',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  empty: { ...typography.caption, textAlign: 'center' },
});

