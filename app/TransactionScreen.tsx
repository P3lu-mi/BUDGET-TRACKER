import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, SafeAreaView, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { FontAwesome } from '@expo/vector-icons';

const transactions = [
  { id: '1', category: 'Shopping', description: 'Buy some grocery', amount: -12000, time: '10:00 AM', icon: 'shopping-bag', color: '#FFE4C4', iconColor: '#FF9500' },
  { id: '2', category: 'Subscription', description: 'Udemy+ Annual..', amount: -8000, time: '03:30 PM', icon: 'play-circle', color: '#E0F7E6', iconColor: '#4CD964' },
  { id: '3', category: 'Food', description: 'Buy a noodles', amount: -3200, time: '07:30 PM', icon: 'cutlery', color: '#FFE0E0', iconColor: '#FF3B30' },
  { id: '4', category: 'Stipend', description: 'Stipend for July', amount: 50000, time: '04:30 PM', icon: 'money', color: '#E0F7E6', iconColor: '#4CD964' },
  { id: '5', category: 'Transportation', description: 'Keke', amount: -1800, time: '08:30 PM', icon: 'car', color: '#E0F7E6', iconColor: '#4CD964' },
];

const TransactionScreen = () => {
  const navigation = useNavigation();
  
  const renderItem = ({ item, index, section }) => (
    <View style={styles.transactionItem}>
      <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
        <FontAwesome name={item.icon} size={20} color={item.iconColor} />
      </View>
      <View style={styles.transactionDetails}>
        <Text style={styles.transactionCategory}>{item.category}</Text>
        <Text style={styles.transactionDescription}>{item.description}</Text>
      </View>
      <View style={styles.amountContainer}>
        <Text style={[
          styles.transactionAmount, 
          item.amount < 0 ? styles.expense : styles.income
        ]}>
          {item.amount < 0 ? `- ₦${Math.abs(item.amount).toLocaleString()}` : `+ ₦${item.amount.toLocaleString()}`}
        </Text>
        <Text style={styles.timeText}>{item.time}</Text>
      </View>
    </View>
  );

  const renderSectionHeader = ({ section }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{section.title}</Text>
    </View>
  );

  const sections = [
    { title: 'Today', data: transactions.slice(0, 3) },
    { title: 'Yesterday', data: transactions.slice(3, 5) }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.dropdownContainer}>
          <Text style={styles.monthText}>Month</Text>
          <FontAwesome name="chevron-down" size={14} color="#4CD964" />
        </View>
        <TouchableOpacity>
          <FontAwesome name="bars" size={20} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Financial Report Button */}
      <TouchableOpacity style={styles.reportButton}>
        <Text style={styles.reportButtonText}>See your financial report</Text>
        <FontAwesome name="chevron-right" size={16} color="#4CD964" />
      </TouchableOpacity>

      {/* Today Section */}
<Text style={styles.sectionTitle}>Today</Text>
<View>
  {sections[0].data.map((item, index) => (
    <View key={item.id || `today-${index}`}>
      {renderItem({ item, index })}
    </View>
  ))}
</View>

{/* Yesterday Section */}
<Text style={styles.sectionTitle}>Yesterday</Text>
<View>
  {sections[1].data.map((item, index) => (
    <View key={item.id || `yesterday-${index}`}>
      {renderItem({ item, index })}
    </View>
  ))}
</View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity 
        style={styles.navItem}
        onPress={() => navigation.navigate('HomeScreen')}>
          <FontAwesome name="home" size={24} color="#AAAAAA" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <FontAwesome name="exchange" size={24} color="#00A86B" />
          <Text style={[styles.navText, styles.activeNavText]}>Transaction</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.addButton}
        onPress={() => navigation.navigate('WalletBalanceScreen')}
        >
          <FontAwesome name="plus" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}
        onPress={() => navigation.navigate('BudgetScreen')}
        >
          <FontAwesome name="pie-chart" size={24} color="#AAAAAA" />
          <Text style={styles.navText}>Budget</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}
        onPress={() => navigation.navigate('ProfileScreen')}
        >
          <FontAwesome name="user" size={20} color="#AAAAAA" />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFBF00',
    paddingHorizontal: 15,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 15,
  },
  dropdownContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  monthText: {
    fontSize: 16,
    fontWeight: '500',
    marginRight: 5,
  },
  reportButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#E0F7E6',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  reportButtonText: {
    color: '#4CD964',
    fontSize: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionCategory: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  transactionDescription: {
    fontSize: 14,
    color: '#757575',
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  timeText: {
    fontSize: 12,
    color: '#757575',
  },
  expense: {
    color: '#FF3B30',
  },
  income: {
    color: '#4CD964',
  },
  bottomNavigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  navItem: {
    alignItems: 'center',
  },
  navText: {
    fontSize: 12,
    color: '#757575',
    marginTop: 5,
  },
  activeNavText: {
    color: '#4CD964',
  },
  addButton: {
    backgroundColor: '#4CD964',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -25,
  },
  sectionHeader: {
    paddingVertical: 5,
  },
  sectionHeaderText: {
    fontSize: 18,
    fontWeight: 'bold',
  }
});

export default TransactionScreen;