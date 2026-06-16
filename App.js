import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Screens
import HomeScreen from './src/screens/HomeScreen';
import CategoriesScreen from './src/screens/CategoriesScreen';
import SearchScreen from './src/screens/SearchScreen';
import FavoritesScreen from './src/screens/FavoritesScreen';
import SettingsScreen from './src/screens/SettingsScreen';

const Tab = createBottomTabNavigator();

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [fontsLoaded] = useFonts({
    'Almarai-Bold': require('./assets/fonts/Almarai-Bold.ttf'),
    'Almarai-Regular': require('./assets/fonts/Almarai-Regular.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
      loadTheme();
    }
  }, [fontsLoaded]);

  const loadTheme = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem('isDarkMode');
      if (savedTheme !== null) {
        setIsDarkMode(JSON.parse(savedTheme));
      }
    } catch (error) {
      console.log('Error loading theme:', error);
    }
  };

  const toggleTheme = async () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    try {
      await AsyncStorage.setItem('isDarkMode', JSON.stringify(newTheme));
    } catch (error) {
      console.log('Error saving theme:', error);
    }
  };

  if (!fontsLoaded) {
    return null;
  }

  const colors = isDarkMode ? {
    primary: '#1a5f3f',
    secondary: '#d4af37',
    background: '#1e1e1e',
    surface: '#2d2d2d',
    text: '#ffffff',
    textSecondary: '#b0b0b0',
    tabBar: '#2d2d2d',
    tabBarActive: '#d4af37'
  } : {
    primary: '#1a5f3f',
    secondary: '#d4af37',
    background: '#ffffff',
    surface: '#f5f5f5',
    text: '#000000',
    textSecondary: '#666666',
    tabBar: '#ffffff',
    tabBarActive: '#1a5f3f'
  };

  return (
    <NavigationContainer>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: true,
          tabBarActiveTintColor: colors.tabBarActive,
          tabBarInactiveTintColor: colors.textSecondary,
          tabBarStyle: {
            backgroundColor: colors.tabBar,
            borderTopColor: colors.secondary,
            borderTopWidth: 1,
            paddingBottom: 5,
          },
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: '#ffffff',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 18,
          },
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Categories') {
              iconName = focused ? 'apps' : 'apps';
            } else if (route.name === 'Search') {
              iconName = focused ? 'magnify' : 'magnify';
            } else if (route.name === 'Favorites') {
              iconName = focused ? 'heart' : 'heart-outline';
            } else if (route.name === 'Settings') {
              iconName = focused ? 'cog' : 'cog-outline';
            }
            return <Icon name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen
          name="Home"
          children={() => <HomeScreen isDarkMode={isDarkMode} colors={colors} />}
          options={{ title: 'الرئيسية' }}
        />
        <Tab.Screen
          name="Categories"
          children={() => <CategoriesScreen isDarkMode={isDarkMode} colors={colors} />}
          options={{ title: 'الفئات' }}
        />
        <Tab.Screen
          name="Search"
          children={() => <SearchScreen isDarkMode={isDarkMode} colors={colors} />}
          options={{ title: 'بحث' }}
        />
        <Tab.Screen
          name="Favorites"
          children={() => <FavoritesScreen isDarkMode={isDarkMode} colors={colors} toggleTheme={toggleTheme} />}
          options={{ title: 'المفضلة' }}
        />
        <Tab.Screen
          name="Settings"
          children={() => <SettingsScreen isDarkMode={isDarkMode} colors={colors} toggleTheme={toggleTheme} />}
          options={{ title: 'الإعدادات' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
