// Token desain RacikIn — diturunkan dari mockup high-fidelity
export const colors = {
  primary: '#33401F',       // hijau tua — tombol utama, logo, teks judul
  primaryDark: '#202913',
  primaryLight: '#556B35',
  background: '#FAF9F6',    // Soft cream/warm white background
  surface: '#FFFFFF',       // Clean white for cards and floating surfaces
  surfaceMuted: '#F3F2EC',  // Soft grey/beige for subtle sections
  border: '#E6E5DF',        // Soft border lines
  text: '#1C2312',          // Dark olive-tinted charcoal text
  textMuted: '#7E8277',      // Muted slate text
  white: '#FFFFFF',
  heart: '#E23744',
  accentYellow: '#F3C452',  // Warm gold — chip kategori "Sarapan"
  accentGreen: '#A3D9C9',   // Soft sage — chip kategori "Makan Siang"
  accentOrange: '#F29F67',  // Soft terracotta — chip kategori "Makan Malam"
  accentPink: '#ECC1C1',    // Soft blush — chip kategori "Cemilan"
  success: '#469655',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const radius = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,
  pill: 999,
};

export const shadows = {
  light: {
    shadowColor: '#1C2312',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  medium: {
    shadowColor: '#1C2312',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  heavy: {
    shadowColor: '#1C2312',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
  },
};

export const typography = {
  heading: { fontSize: 24, fontWeight: 'bold', color: colors.text, letterSpacing: -0.5 },
  subheading: { fontSize: 16, fontWeight: '700', color: colors.text },
  body: { fontSize: 14, fontWeight: '400', color: colors.text, lineHeight: 20 },
  caption: { fontSize: 12, fontWeight: '500', color: colors.textMuted },
  button: { fontSize: 15, fontWeight: '700', color: colors.white },
};

export const CATEGORIES = [
  { key: 'sarapan', label: 'Sarapan', color: colors.accentYellow },
  { key: 'makan_siang', label: 'Makan Siang', color: colors.accentGreen },
  { key: 'makan_malam', label: 'Makan Malam', color: colors.accentOrange },
  { key: 'cemilan', label: 'Cemilan', color: colors.accentPink },
];

