import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Image,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { getDailyQuote, getFeaturedBooks } from '../services/BooksService';

const { width } = Dimensions.get('window');

const HomeScreen = ({ isDarkMode, colors }) => {
  const [dailyQuote, setDailyQuote] = useState(null);
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHomeData();
  }, []);

  const loadHomeData = async () => {
    try {
      setLoading(true);
      const quote = await getDailyQuote();
      const books = await getFeaturedBooks();
      setDailyQuote(quote);
      setFeaturedBooks(books);
    } catch (error) {
      console.log('Error loading home data:', error);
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
    quoteCard: {
      backgroundColor: colors.primary,
      borderRadius: 15,
      padding: 20,
      marginVertical: 20,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3,
      elevation: 5,
    },
    quoteIcon: {
      fontSize: 30,
      color: colors.secondary,
      marginBottom: 10,
    },
    quoteText: {
      color: '#ffffff',
      fontSize: 16,
      fontWeight: '600',
      lineHeight: 24,
      textAlign: 'center',
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: colors.text,
      marginTop: 20,
      marginBottom: 10,
    },
    bookCard: {
      backgroundColor: colors.surface,
      borderRadius: 10,
      marginRight: 15,
      overflow: 'hidden',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 3,
      elevation: 3,
    },
    bookImage: {
      width: 140,
      height: 200,
      backgroundColor: colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
    },
    bookImagePlaceholder: {
      fontSize: 40,
    },
    bookTitle: {
      color: colors.text,
      fontSize: 12,
      fontWeight: '600',
      padding: 8,
      textAlign: 'center',
    },
    welcomeText: {
      fontSize: 24,
      fontWeight: 'bold',
      color: colors.text,
      marginTop: 15,
      marginBottom: 5,
    },
    welcomeSubtext: {
      fontSize: 14,
      color: colors.textSecondary,
      marginBottom: 10,
    },
    statsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginVertical: 20,
    },
    statCard: {
      backgroundColor: colors.surface,
      paddingVertical: 15,
      paddingHorizontal: 20,
      borderRadius: 10,
      alignItems: 'center',
      flex: 1,
      marginHorizontal: 5,
    },
    statNumber: {
      fontSize: 20,
      fontWeight: 'bold',
      color: colors.primary,
    },
    statLabel: {
      fontSize: 12,
      color: colors.textSecondary,
      marginTop: 5,
    },
  });

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.scrollContainer}>
          {/* Welcome Section */}
          <Text style={styles.welcomeText}>السلام عليكم ورحمة الله</Text>
          <Text style={styles.welcomeSubtext}>أهلاً وسهلاً في مكتبتك الإسلامية</Text>

          {/* Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Icon name="book-multiple" size={24} color={colors.primary} />
              <Text style={styles.statNumber}>500+</Text>
              <Text style={styles.statLabel}>كتاب</Text>
            </View>
            <View style={styles.statCard}>
              <Icon name="bookmark-multiple" size={24} color={colors.primary} />
              <Text style={styles.statNumber}>9</Text>
              <Text style={styles.statLabel}>فئات</Text>
            </View>
            <View style={styles.statCard}>
              <Icon name="author" size={24} color={colors.primary} />
              <Text style={styles.statNumber}>100+</Text>
              <Text style={styles.statLabel}>مؤلف</Text>
            </View>
          </View>

          {/* Daily Quote */}
          {dailyQuote && (
            <View style={styles.quoteCard}>
              <Icon name="format-quote-open" style={styles.quoteIcon} />
              <Text style={styles.quoteText}>{dailyQuote.text}</Text>
              <Text style={[styles.quoteText, { marginTop: 10, fontSize: 12 }]}>
                — {dailyQuote.source}
              </Text>
            </View>
          )}

          {/* Featured Books */}
          <Text style={styles.sectionTitle}>📚 الكتب المميزة</Text>
          <FlatList
            data={featuredBooks}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.bookCard}>
                <View style={styles.bookImage}>
                  <Icon name="book" size={50} color={colors.secondary} style={styles.bookImagePlaceholder} />
                </View>
                <Text style={styles.bookTitle}>{item.title}</Text>
              </TouchableOpacity>
            )}
            scrollEnabled={false}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default HomeScreen;
