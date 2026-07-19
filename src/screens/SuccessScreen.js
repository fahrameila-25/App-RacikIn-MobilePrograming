import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import PrimaryButton from '../components/PrimaryButton';
import { colors, spacing, typography, radius, shadows } from '../theme/theme';

export default function SuccessScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeContainer}>
      <View style={styles.container}>
        {/* Success concentric rings */}
        <View style={styles.iconContainer}>
          <View style={styles.outerRing}>
            <View style={styles.middleRing}>
              <View style={styles.iconCircle}>
                <Ionicons name="checkmark" size={40} color={colors.white} />
              </View>
            </View>
          </View>
        </View>

        {/* Text Details Card */}
        <View style={styles.card}>
          <Text style={styles.title}>Berhasil Disimpan!</Text>
          <Text style={styles.subtitle}>Resep masakan rumahan barumu telah berhasil ditambahkan dan dibagikan.</Text>
        </View>

        <PrimaryButton
          title="Kembali ke Beranda"
          onPress={() => navigation.navigate('MainTabs', { screen: 'Beranda' })}
          style={styles.button}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: { flex: 1, backgroundColor: colors.background },
  container: { 
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center', 
    padding: spacing.xl 
  },
  iconContainer: {
    marginBottom: spacing.xl,
  },
  outerRing: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#E9F7EC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  middleRing: {
    width: 108,
    height: 108,
    borderRadius: 54,
    backgroundColor: '#D1F0D7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.medium,
  },
  card: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    width: '100%',
    marginBottom: spacing.xl,
    ...shadows.light,
  },
  title: { 
    ...typography.heading, 
    color: colors.success,
    fontSize: 22,
    marginBottom: spacing.xs,
  },
  subtitle: { 
    ...typography.body, 
    color: colors.textMuted, 
    textAlign: 'center', 
    lineHeight: 22,
  },
  button: {
    width: '100%',
  },
});

