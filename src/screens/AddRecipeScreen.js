import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet, Image, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import PrimaryButton from '../components/PrimaryButton';
import CategoryChip from '../components/CategoryChip';
import { useRecipes } from '../hooks/useRecipes';
import { colors, spacing, radius, typography, shadows, CATEGORIES } from '../theme/theme';

export default function AddRecipeScreen({ navigation }) {
  const { addRecipe } = useRecipes();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].key);
  const [photo, setPhoto] = useState(null);
  const [ingredientsText, setIngredientsText] = useState('');
  const [seasoningsText, setSeasoningsText] = useState('');
  const [stepsText, setStepsText] = useState('');
  const [loading, setLoading] = useState(false);

  // Focus states
  const [focusField, setFocusField] = useState(null);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Izin diperlukan', 'Izinkan akses galeri untuk memilih foto resep.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({ quality: 0.7, base64: true });
    if (!result.canceled) {
      setPhoto(result.assets[0]);
    }
  };

  const removeImage = () => {
    setPhoto(null);
  };

  const handleSubmit = async () => {
    if (!title || !ingredientsText || !stepsText) {
      Alert.alert('Lengkapi data', 'Nama masakan, bahan, dan cara membuat wajib diisi.');
      return;
    }
    setLoading(true);
    try {
      await addRecipe(
        {
          title: title.trim(),
          category,
          ingredients: ingredientsText.split('\n').map((s) => s.trim()).filter(Boolean),
          seasonings: seasoningsText.split('\n').map((s) => s.trim()).filter(Boolean),
          steps: stepsText.split('\n').map((s) => s.trim()).filter(Boolean),
        },
        photo
      );
      navigation.navigate('Success');
    } catch (err) {
      Alert.alert('Gagal menyimpan', err.message ?? 'Terjadi kesalahan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeContainer} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Bagikan Resep Baru</Text>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView 
          style={styles.container} 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.label}>Nama Masakan</Text>
        <TextInput 
          style={[
            styles.input, 
            focusField === 'title' && styles.inputFocused
          ]} 
          value={title} 
          onChangeText={setTitle} 
          placeholder="cth. Tumis Kangkung Pedas" 
          placeholderTextColor={colors.textMuted}
          onFocus={() => setFocusField('title')}
          onBlur={() => setFocusField(null)}
        />

        <Text style={styles.label}>Kategori</Text>
        <View style={styles.chipsRow}>
          {CATEGORIES.map((c) => (
            <CategoryChip
              key={c.key}
              label={c.label}
              color={c.color}
              selected={category === c.key}
              onPress={() => setCategory(c.key)}
            />
          ))}
        </View>

        <Text style={styles.label}>Foto Masakan</Text>
        {photo ? (
          <View style={styles.photoContainer}>
            <Image source={{ uri: photo.uri }} style={styles.photoPreview} />
            <TouchableOpacity style={styles.removePhotoBtn} onPress={removeImage} activeOpacity={0.8}>
              <Ionicons name="close" size={20} color={colors.white} />
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.photoBox} onPress={pickImage} activeOpacity={0.7}>
            <Ionicons name="camera-outline" size={32} color={colors.primary} />
            <Text style={styles.photoUploadText}>Pilih Foto Masakan Terbaikmu</Text>
            <Text style={styles.photoUploadSubtitle}>Format JPG/PNG, Maksimal 5MB</Text>
          </TouchableOpacity>
        )}

        <Text style={styles.label}>Bahan-Bahan (satu bahan per baris)</Text>
        <TextInput
          style={[
            styles.input, 
            styles.textArea,
            focusField === 'ingredients' && styles.inputFocused
          ]}
          value={ingredientsText}
          onChangeText={setIngredientsText}
          placeholder={'2 ikat kangkung segar, siangi\n3 siung bawang putih, iris tipis\n2 buah cabai merah, potong serong'}
          placeholderTextColor={colors.textMuted}
          multiline
          onFocus={() => setFocusField('ingredients')}
          onBlur={() => setFocusField(null)}
        />

        <Text style={styles.label}>Bumbu Tambahan (opsional — satu bumbu per baris)</Text>
        <TextInput
          style={[
            styles.input, 
            styles.textArea,
            focusField === 'seasonings' && styles.inputFocused
          ]}
          value={seasoningsText}
          onChangeText={setSeasoningsText}
          placeholder={'1 sdt garam dapur\n1/2 sdt gula pasir\n1 sdm saus tiram'}
          placeholderTextColor={colors.textMuted}
          multiline
          onFocus={() => setFocusField('seasonings')}
          onBlur={() => setFocusField(null)}
        />

        <Text style={styles.label}>Langkah Pembuatan (satu langkah per baris)</Text>
        <TextInput
          style={[
            styles.input, 
            styles.textArea,
            focusField === 'steps' && styles.inputFocused
          ]}
          value={stepsText}
          onChangeText={setStepsText}
          placeholder={'Panaskan 2 sdm minyak goreng, tumis bawang putih & cabai hingga harum\nMasukkan kangkung yang sudah bersih, aduk dengan cepat\nTambahkan saus tiram, garam, dan gula, sajikan hangat'}
          placeholderTextColor={colors.textMuted}
          multiline
          onFocus={() => setFocusField('steps')}
          onBlur={() => setFocusField(null)}
        />

        <PrimaryButton 
          title="Simpan & Publikasikan" 
          onPress={handleSubmit} 
          loading={loading} 
          style={styles.submitBtn} 
        />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: { flex: 1, backgroundColor: colors.background },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.surface,
  },
  headerTitle: {
    ...typography.subheading,
    fontSize: 18,
    fontWeight: '800',
    color: colors.primary,
    textAlign: 'center',
  },
  container: { flex: 1 },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: 120,
  },
  label: { 
    ...typography.caption, 
    fontWeight: '700',
    color: colors.text,
    marginTop: spacing.md, 
    marginBottom: spacing.xs 
  },
  input: {
    borderWidth: 1.5, 
    borderColor: colors.border, 
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md, 
    paddingVertical: spacing.sm + 4,
    backgroundColor: colors.surface, 
    fontSize: 14, 
    color: colors.text,
  },
  inputFocused: {
    borderColor: colors.primary,
  },
  textArea: { minHeight: 90, textAlignVertical: 'top' },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs, marginBottom: spacing.xs },
  photoContainer: {
    position: 'relative',
    height: 160,
    borderRadius: radius.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.light,
  },
  photoPreview: { width: '100%', height: '100%', resizeMode: 'cover' },
  removePhotoBtn: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: '#00000080',
    borderRadius: radius.pill,
    padding: 6,
  },
  photoBox: {
    height: 140, 
    borderRadius: radius.md, 
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center', 
    justifyContent: 'center', 
    borderWidth: 2, 
    borderColor: colors.border, 
    borderStyle: 'dashed',
    padding: spacing.md,
  },
  photoUploadText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginTop: spacing.sm,
  },
  photoUploadSubtitle: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
  submitBtn: {
    marginTop: spacing.xl,
  },
});
