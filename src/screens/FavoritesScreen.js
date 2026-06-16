import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Switch,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { getFavoriteBooks } from '../services/BooksService';

const FavoritesScreen = ({ isDarkMode, colors, toggleTheme }) => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      setLoading(true);
      const fav = await getFavoriteBooks();
      setFavorites(fav);
    } catch (error) {
      console.log('Error loading favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    scrollContainer: {
      paddingHorizontal: 15,
      paddingVertical: 10,
    },
    headerSection: {
      marginBottom: 20,
    },
    headerTitle: {
      fontSize: 22,
      fontWeight: 'bold',
      color: colors.text,
      marginBottom: 5,
    },
    headerSubtitle: {
      fontSize: 14,
      color: colors.textSecondary,
    },
    statsContainer: {
      backgroundColor: colors.surface,
      padding: 15,
      borderRadius: 10,
      marginBottom: 20,
      borderLeftWidth: 4,
      borderLeftColor: colors.primary,
    },
    statsText: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.text,
      marginBottom: 5,
    },
    statsNumber: {
      fontSize: 24,
      fontWeight: 'bold',
      color: colors.primary,
    },
    bookItem: {
      backgroundColor: colors.surface,
      padding: 12,
      marginBottom: 10,
      borderRadius: 8,
      flexDirection: 'row',
      alignItems: 'center',
    },
    bookIcon: {
      fontSize: 30,
      color: colors.secondary,
      marginRight: 12,
    },
    bookInfo: {
      flex: 1,
    },
    bookTitle: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.text,
      marginBottom: 4,
    },
    bookAuthor: {
      fontSize: 12,
      color: colors.textSecondary,
    },
    removeButton: {
      padding: 8,
    },
    removeIcon: {
      fontSize: 20,
      color: '#e74c3c',
    },
    emptyContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 50,
    },
    emptyText: {
      fontSize: 16,
      color: colors.textSecondary,
      marginTop: 15,
    },
    themeSection: {
      backgroundColor: colors.surface,
      padding: 15,
      borderRadius: 10,
      marginTop: 20,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    themeSectionLabel: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.text,
      flexDirection: 'row',
      alignItems: 'center',
    },
    themeIcon: {
      fontSize: 20,
      color: colors.primary,
      marginRight: 10,
    },
    switchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
  });

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.scrollContainer}>
          {/* Header */}
          <View style={styles.headerSection}>
            <Text style={styles.headerTitle}>⭐ الكتب المفضلة</Text>
            <Text style={styles.headerSubtitle}>
              احفظ واقرأ كتبك المفضلة في أي وقت
            </Text>
          </View>

          {/* Stats */}
          <View style={styles.statsContainer}>
            <Text style={styles.statsText}>عدد الكتب المفضلة</Text>
            <Text style={styles.statsNumber}>{favorites.length}</Text>
          </View>

          {/* Books List */}
          {favorites.length > 0 ? (
            <FlatList
              data={favorites}
              scrollEnabled={false}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.bookItem}>
                  <Icon name="heart" style={styles.bookIcon} />
                  <View style={styles.bookInfo}>
                    <Text style={styles.bookTitle}>{item.title}</Text>
                    <Text style={styles.bookAuthor}>{item.author}</Text>
                  </View>
                  <TouchableOpacity style={styles.removeButton}>
                    <Icon name="close" style={styles.removeIcon} />
                  </TouchableOpacity>
                </TouchableOpacity>
              )}
            />
          ) : (
            <View style={styles.emptyContainer}>
              <Icon name="heart-outline" size={60} color={colors.textSecondary} />
              <Text style={styles.emptyText}>لم تضف أي كتب للمفضلة بعد</Text>
            </View>
          )}

          {/* Theme Toggle */}
          <View style={styles.themeSection}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Icon
                name={isDarkMode ? 'moon-waning-crescent' : 'white-balance-sunny'}
                style={styles.themeIcon}
              />
              <Text style={styles.themeSectionLabel}>
                {isDarkMode ? 'الوضع الليلي' : 'الوضع النهاري'}
              </Text>
            </View>
            <Switch
              value={isDarkMode}
              onValueChange={toggleTheme}
              trackColor={{ false: '#ccc', true: colors.primary }}
              thumbColor={isDarkMode ? colors.secondary : '#fff'}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default FavoritesScreen;
