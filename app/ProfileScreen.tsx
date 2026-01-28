import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { FontAwesome } from '@expo/vector-icons';

const ProfileScreen = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#FFBF00" barStyle="dark-content" />
      
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollViewContent}
      >
        {/* Enhanced Header with solid background */}
        <View style={styles.headerBackground}>
          <View style={styles.header}>
            <View style={styles.profileContainer}>
              <Image
                source={require('../assets/images/profile.png')}
                style={styles.profileImage}
              />
              <View style={styles.editIconContainer}>
                <TouchableOpacity>
                  <FontAwesome name="pencil" size={14} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </View>
            
            <View style={styles.nameContainer}>
              <Text style={styles.usernameLabel}>Username</Text>
              <Text style={styles.username}>Akolade Oluwapelumi</Text>
            </View>
          </View>
        </View>
        
        {/* Profile Options Card */}
        <View style={styles.profileOptionsCard}>
          <Text style={styles.optionsTitle}>Profile Settings</Text>
          
          <TouchableOpacity 
            style={styles.optionItem} 
            onPress={() => navigation.navigate('AccountScreen')}
          >
            <View style={[styles.iconContainer, { backgroundColor: '#E6F7FF' }]}>
              <FontAwesome name="user" size={20} color="#007B55" />
            </View>
            <View style={styles.optionTextContainer}>
              <Text style={styles.optionText}>Account</Text>
              <Text style={styles.optionDescription}>Personal information and details</Text>
            </View>
            <FontAwesome name="chevron-right" size={14} color="#CCCCCC" />
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.optionItem} 
            onPress={() => navigation.navigate('SettingsScreen')}
          >
            <View style={[styles.iconContainer, { backgroundColor: '#FFF9DB' }]}>
              <FontAwesome name="cog" size={20} color="#007B55" />
            </View>
            <View style={styles.optionTextContainer}>
              <Text style={styles.optionText}>Settings</Text>
              <Text style={styles.optionDescription}>App preferences and configurations</Text>
            </View>
            <FontAwesome name="chevron-right" size={14} color="#CCCCCC" />
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.optionItem} 
            onPress={() => navigation.navigate('ExportDataScreen')}
          >
            <View style={[styles.iconContainer, { backgroundColor: '#E8F5E9' }]}>
              <FontAwesome name="download" size={20} color="#007B55" />
            </View>
            <View style={styles.optionTextContainer}>
              <Text style={styles.optionText}>Export Data</Text>
              <Text style={styles.optionDescription}>Download your transaction history</Text>
            </View>
            <FontAwesome name="chevron-right" size={14} color="#CCCCCC" />
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.optionItem, styles.logoutButton, { borderBottomWidth: 0 }]} 
            onPress={() => navigation.navigate('LoginScreen')}
          >
            <View style={[styles.iconContainer, { backgroundColor: '#FFEBEE' }]}>
              <FontAwesome name="sign-out" size={20} color="#D9534F" />
            </View>
            <View style={styles.optionTextContainer}>
              <Text style={[styles.optionText, { color: '#D9534F' }]}>Logout</Text>
              <Text style={[styles.optionDescription, { color: '#FF9A9A' }]}>Sign out from your account</Text>
            </View>
            <FontAwesome name="chevron-right" size={14} color="#FFBDBD" />
          </TouchableOpacity>
        </View>

        {/* App Info Card */}
        <View style={styles.appInfoCard}>
          <TouchableOpacity style={styles.appInfoItem}>
            <FontAwesome name="info-circle" size={18} color="#007B55" />
            <Text style={styles.appInfoText}>App version 2.3.1</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      
      {/* Bottom Nav - Untouched as requested */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('HomeScreen')}>
          <FontAwesome name="home" size={24} color="#AAAAAA" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('TransactionScreen')}>
          <FontAwesome name="exchange" size={20} color="#AAAAAA" />
          <Text style={styles.navText}>Transaction</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('WalletBalanceScreen')}>
          <FontAwesome name="plus" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('BudgetScreen')}>
          <FontAwesome name="pie-chart" size={20} color="#AAAAAA" />
          <Text style={styles.navText}>Budget</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.navItem, styles.activeNav]}>
          <FontAwesome name="user" size={20} color="#00A86B" />
          <Text style={[styles.navText, styles.activeNavText]}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFBF00',
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    paddingBottom: 90, // Give extra space for bottom nav
  },
  headerBackground: {
    backgroundColor: '#FFBF00',
    paddingTop: 20,
    paddingBottom: 30,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  profileContainer: {
    height: 90,
    width: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    overflow: 'hidden',
    position: 'relative',
  },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: 45,
  },
  editIconContainer: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    backgroundColor: '#007B55',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  nameContainer: {
    marginLeft: 20,
  },
  usernameLabel: {
    fontSize: 14,
    color: '#333333',
    fontWeight: '500',
    opacity: 0.7,
  },
  username: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000000',
    marginTop: 4,
  },
  profileOptionsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginHorizontal: 16,
    marginTop: -20,
    paddingHorizontal: 16,
    paddingVertical: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  optionsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 16,
    paddingLeft: 8,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionTextContainer: {
    flex: 1,
    marginLeft: 16,
  },
  optionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  optionDescription: {
    fontSize: 12,
    color: '#888888',
    marginTop: 2,
  },
  logoutButton: {
    marginTop: 8,
  },
  appInfoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginHorizontal: 16,
    marginTop: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  appInfoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  appInfoText: {
    fontSize: 14,
    color: '#666666',
    marginLeft: 10,
  },
  // Bottom Nav
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  navText: {
    fontSize: 12,
    color: '#AAAAAA',
    marginTop: 4,
  },
  activeNav: {
    borderBottomWidth: 2,
    borderBottomColor: '#00A86B',
  },
  activeNavText: {
    color: '#00A86B',
    fontWeight: 'bold',
  },
  addButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#00A86B',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -25,
  },
});

export default ProfileScreen;