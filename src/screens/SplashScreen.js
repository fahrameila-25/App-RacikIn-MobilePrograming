import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import PrimaryButton from '../components/PrimaryButton';
import { colors, spacing, typography, radius, shadows } from '../theme/theme';

const { height } = Dimensions.get('window');

export default function SplashScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      {/* Decorative concentric circles for logo */}
      <View style={styles.artworkContainer}>
        <View style={styles.outerRing}>
          <View style={styles.middleRing}>
            <View style={styles.logoCircle}>
              <Ionicons name="restaurant" size={48} color={colors.white} />
            </View>
          </View>
        </View>
      </View>

      {/* Welcome Card Container */}
      <View style={styles.welcomeCard}>
        <Text style={styles.brand}>RacikIn</Text>
        <Text style={styles.tagline}>Resep Rasa Rumahan</Text>
        
        <Text style={styles.subtitle}>
          Temukan, catat, dan bagikan resep hidangan keluarga terbaik secara instan di dalam satu wadah praktis.
        </Text>

        <PrimaryButton
          title="Mulai Memasak"
          onPress={() => navigation.replace('Login')}
          style={styles.button}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'space-between',
    paddingBottom: spacing.lg,
  },
  artworkContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: height * 0.05,
  },
  outerRing: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: colors.primaryLight + '10',
    alignItems: 'center',
    justifyContent: 'center',
  },
  middleRing: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: colors.primaryLight + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.medium,
  },
  welcomeCard: {
    backgroundColor: colors.surface,
    marginHorizontal: spacing.lg,
    padding: spacing.xl,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    ...shadows.heavy,
  },
  brand: {
    ...typography.heading,
    fontSize: 32,
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  tagline: {
    ...typography.subheading,
    fontSize: 16,
    color: colors.textMuted,
    fontWeight: '600',
    marginBottom: spacing.md,
  },
  subtitle: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: 22,
  },
  button: {
    width: '100%',
  },
});

