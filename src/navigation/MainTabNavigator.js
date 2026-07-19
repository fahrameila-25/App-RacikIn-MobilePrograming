import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { View, StyleSheet } from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import AddRecipeScreen from '../screens/AddRecipeScreen';
import NotificationScreen from '../screens/NotificationScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { colors, shadows, radius } from '../theme/theme';

const Tab = createBottomTabNavigator();

const ICONS = {
  Beranda: 'home',
  Suka: 'heart',
  Tambah: 'add',
  Notifikasi: 'notifications',
  Profil: 'person',
};

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: styles.tabBar,
        tabBarIcon: ({ color, size, focused }) => {
          if (route.name === 'Tambah') {
            return (
              <View style={styles.addButton}>
                <Ionicons name="add" size={28} color={colors.white} />
              </View>
            );
          }
          return (
            <Ionicons 
              name={ICONS[route.name] + (focused ? '' : '-outline')} 
              size={24} 
              color={color} 
            />
          );
        },
      })}
    >
      <Tab.Screen name="Beranda" component={HomeScreen} />
      <Tab.Screen name="Suka" component={FavoritesScreen} />
      <Tab.Screen name="Tambah" component={AddRecipeScreen} />
      <Tab.Screen name="Notifikasi" component={NotificationScreen} />
      <Tab.Screen name="Profil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: 24,
    left: 20,
    right: 20,
    height: 64,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderTopWidth: 0,
    paddingBottom: 0, // override default padding for android/ios
    ...shadows.medium,
    elevation: 8,
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -24,
    ...shadows.medium,
  },
});

