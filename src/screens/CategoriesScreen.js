import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { getBooksByCategory } from '../services/BooksService';

const { width } = Dimensions.get('window');

const CATEGORIES = [
  { id: 1, name: 'القرآن والتفسير', icon: 'book-open', color: '#e74c3c' },
  { id: 2, name: 'الحديث الشريف', icon: 'scroll-horizontal', color: '#3498db' },
  { id: 3, name: 'العقيدة', icon: 'star', color: '#f39c12' },
  { id: 4, name: 'الفقه', icon: 'scale-balance', color: '#9b59b6' },
  { id: 5, name: 'السيرة النبوية', icon: 'person-outline', color: '#1abc9c' },
  { id: 6, name: 'التاريخ الإسلامي', icon: 'history', color: '#34495e' },
  { id: 7, name: 'الأذكار والأدعية', icon: 'hands-pray', color: '#d4af37' },
  { id: 8, name: 'التجويد', icon: 'music-note', color: '#2ecc71' },
  { id: 9, name: 'كتب العلماء', icon: 'lightbulb', color: '#e67e22' },
];

const CategoriesScreen = ({ isDarkMode, colors }) => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [categoryBooks, setCategoryBooks] = useState([]);

  const handleCategorySelect = async (category) => {
    setSelectedCategory(category);
    try {
      const books = await getBooksByCategory(category.id);
      setCategoryBooks(books);
    } catch (error) {
      console.log('Error loading category books:', error);
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    scrollContainer: {
      paddingHorizontal: 10,
      paddingVertical: 10,
    },
    categoriesGrid: {
      paddingHorizontal: 5,
      marginBottom: 20,
    },
    categoryCard: {
      width: (width - 40) / 2,
      marginHorizontal: 5,
      marginVertical: 8,
      borderRadius: 12,
      overflow: 'hidden',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 3,
      elevation: 5,
    },
    categoryCardContent: {
      padding: 15,
      justifyContent: 'center',
      alignItems: 'center',
      height: 140,
    },
    categoryIcon: {
      fontSize: 32,
      marginBottom: 8,
      color: '#ffffff',
    },
    categoryName: {
      fontSize: 13,
      fontWeight: '600',
      color: '#ffffff',
      textAlign: 'center',
    },
    booksListContainer: {
      marginTop: 20,
      paddingHorizontal: 10,
    },
    booksListTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: colors.text,
      marginBottom: 15,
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
      color: colors.primary,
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
  });

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.scrollContainer}>
          {/* Categories Grid */}
          <FlatList
            data={CATEGORIES}
            numColumns={2}
            scrollEnabled={false}
            keyExtractor={(item) => item.id.toString()}
            columnWrapperStyle={styles.categoriesGrid}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.categoryCard}
                onPress={() => handleCategorySelect(item)}
              >
                <View
                  style={[
                    styles.categoryCardContent,
                    { backgroundColor: item.color },
                  ]}
                >
                  <Icon name={item.icon} style={styles.categoryIcon} />
                  <Text style={styles.categoryName}>{item.name}</Text>
                </View>
              </TouchableOpacity>
            )}
          />

          {/* Books List */}
          {selectedCategory && categoryBooks.length > 0 && (
            <View style={styles.booksListContainer}>
              <Text style={styles.booksListTitle}>
                {selectedCategory.name}
              </Text>
              <FlatList
                data={categoryBooks}
                scrollEnabled={false}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                  <TouchableOpacity style={styles.bookItem}>
                    <Icon name="book" style={styles.bookIcon} />
                    <View style={styles.bookInfo}>
                      <Text style={styles.bookTitle}>{item.title}</Text>
                      <Text style={styles.bookAuthor}>{item.author}</Text>
                    </View>
                  </TouchableOpacity>
                )}
              />
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default CategoriesScreen;
