import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { searchBooks } from '../services/BooksService';

const { width } = Dimensions.get('window');

const SearchScreen = ({ isDarkMode, colors }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (query) => {
    setSearchQuery(query);
    if (query.length === 0) {
      setSearchResults([]);
      setSearched(false);
      return;
    }

    try {
      setLoading(true);
      const results = await searchBooks(query);
      setSearchResults(results);
      setSearched(true);
    } catch (error) {
      console.log('Error searching books:', error);
    } finally {
      setLoading(false);
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    searchContainer: {
      padding: 15,
      backgroundColor: colors.primary,
    },
    searchInputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderRadius: 10,
      paddingHorizontal: 12,
    },
    searchInput: {
      flex: 1,
      paddingVertical: 12,
      paddingHorizontal: 10,
      fontSize: 16,
      color: colors.text,
    },
    searchIcon: {
      fontSize: 24,
      color: colors.primary,
    },
    resultsContainer: {
      padding: 15,
      flex: 1,
    },
    noResultsContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 50,
    },
    noResultsText: {
      fontSize: 16,
      color: colors.textSecondary,
      marginTop: 10,
    },
    resultsTitle: {
      fontSize: 16,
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
      borderLeftWidth: 4,
      borderLeftColor: colors.primary,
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
      marginBottom: 4,
    },
    bookCategory: {
      fontSize: 11,
      color: colors.primary,
      fontWeight: '500',
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Icon name="magnify" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="ابحث عن كتاب أو مؤلف..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={handleSearch}
            editable={!loading}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => handleSearch('')}>
              <Icon name="close" style={styles.searchIcon} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View style={styles.resultsContainer}>
        {searched && searchResults.length === 0 ? (
          <View style={styles.noResultsContainer}>
            <Icon name="book-search-outline" size={60} color={colors.textSecondary} />
            <Text style={styles.noResultsText}>لم نجد نتائج للبحث</Text>
          </View>
        ) : searched && searchResults.length > 0 ? (
          <>
            <Text style={styles.resultsTitle}>
              تم العثور على {searchResults.length} نتائج
            </Text>
            <FlatList
              data={searchResults}
              scrollEnabled={false}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.bookItem}>
                  <Icon name="book" style={styles.bookIcon} />
                  <View style={styles.bookInfo}>
                    <Text style={styles.bookTitle}>{item.title}</Text>
                    <Text style={styles.bookAuthor}>{item.author}</Text>
                    <Text style={styles.bookCategory}>{item.category}</Text>
                  </View>
                </TouchableOpacity>
              )}
            />
          </>
        ) : (
          <View style={styles.noResultsContainer}>
            <Icon name="magnify" size={60} color={colors.textSecondary} />
            <Text style={styles.noResultsText}>ابدأ البحث عن الكتب المفضلة لديك</Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default SearchScreen;
