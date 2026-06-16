import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Linking,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const SettingsScreen = ({ isDarkMode, colors, toggleTheme }) => {
  const handleAbout = () => {
    Alert.alert(
      'عن التطبيق',
      'مكتبة إسلامية متكاملة\nالإصدار 1.0.0\nجميع الحقوق محفوظة'
    );
  };

  const handleContact = () => {
    Linking.openURL('mailto:support@islamiclibrary.com');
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
    section: {
      marginBottom: 20,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: colors.text,
      marginBottom: 10,
      marginTop: 15,
    },
    settingItem: {
      backgroundColor: colors.surface,
      padding: 15,
      marginBottom: 8,
      borderRadius: 8,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    settingLabel: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    settingIcon: {
      fontSize: 22,
      color: colors.primary,
      marginRight: 12,
      width: 30,
    },
    settingText: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.text,
    },
    settingSubtext: {
      fontSize: 12,
      color: colors.textSecondary,
      marginTop: 2,
    },
    rightArrow: {
      fontSize: 18,
      color: colors.textSecondary,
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
    appVersion: {
      fontSize: 12,
      color: colors.textSecondary,
      textAlign: 'center',
      marginTop: 20,
      paddingBottom: 20,
    },
  });

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.scrollContainer}>
          {/* Header */}
          <View style={styles.headerSection}>
            <Text style={styles.headerTitle}>⚙️ الإعدادات</Text>
            <Text style={styles.headerSubtitle}>تخصيص تجربتك</Text>
          </View>

          {/* Display Settings */}
          <Text style={styles.sectionTitle}>العرض</Text>
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLabel}>
              <Icon name="palette" style={styles.settingIcon} />
              <View>
                <Text style={styles.settingText}>حجم الخط</Text>
                <Text style={styles.settingSubtext}>متوسط</Text>
              </View>
            </View>
            <Icon name="chevron-left" style={styles.rightArrow} />
          </TouchableOpacity>

          <View style={styles.settingItem}>
            <View style={styles.settingLabel}>
              <Icon
                name={isDarkMode ? 'moon-waning-crescent' : 'white-balance-sunny'}
                style={styles.settingIcon}
              />
              <Text style={styles.settingText}>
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

          {/* Content Settings */}
          <Text style={styles.sectionTitle}>المحتوى</Text>
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLabel}>
              <Icon name="download" style={styles.settingIcon} />
              <View>
                <Text style={styles.settingText}>الكتب المحملة</Text>
                <Text style={styles.settingSubtext}>12 كتاب</Text>
              </View>
            </View>
            <Icon name="chevron-left" style={styles.rightArrow} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLabel}>
              <Icon name="trash-can-outline" style={styles.settingIcon} />
              <View>
                <Text style={styles.settingText}>حذف المحفوظ</Text>
                <Text style={styles.settingSubtext}>امسح بيانات التطبيق</Text>
              </View>
            </View>
            <Icon name="chevron-left" style={styles.rightArrow} />
          </TouchableOpacity>

          {/* Reading Settings */}
          <Text style={styles.sectionTitle}>القراءة</Text>
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLabel}>
              <Icon name="bookmark" style={styles.settingIcon} />
              <View>
                <Text style={styles.settingText}>الإشارات المرجعية</Text>
                <Text style={styles.settingSubtext}>حفظ علامات الصفحات</Text>
              </View>
            </View>
            <Switch
              value={true}
              trackColor={{ false: '#ccc', true: colors.primary }}
              thumbColor={colors.secondary}
              disabled
            />
          </TouchableOpacity>

          {/* About & Support */}
          <Text style={styles.sectionTitle}>عام</Text>
          <TouchableOpacity style={styles.settingItem} onPress={handleAbout}>
            <View style={styles.settingLabel}>
              <Icon name="information" style={styles.settingIcon} />
              <View>
                <Text style={styles.settingText}>عن التطبيق</Text>
                <Text style={styles.settingSubtext}>الإصدار 1.0.0</Text>
              </View>
            </View>
            <Icon name="chevron-left" style={styles.rightArrow} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem} onPress={handleContact}>
            <View style={styles.settingLabel}>
              <Icon name="email" style={styles.settingIcon} />
              <View>
                <Text style={styles.settingText}>اتصل بنا</Text>
                <Text style={styles.settingSubtext}>أرسل ملاحظاتك</Text>
              </View>
            </View>
            <Icon name="chevron-left" style={styles.rightArrow} />
          </TouchableOpacity>

          <Text style={styles.appVersion}>
            مكتبة إسلامية v1.0.0\nجميع الحقوق محفوظة © 2024
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default SettingsScreen;
