import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, SafeAreaView, StatusBar, ScrollView, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { FontAwesome } from '@expo/vector-icons';
import { LineChart } from 'react-native-chart-kit';

const { width, height } = Dimensions.get('window');

const transactions = [
  { id: '1', category: 'Shopping', description: 'Buy some grocery', amount: -120000, time: '10:00 AM', icon: 'shopping-cart' },
  { id: '2', category: 'Subscription', description: 'Udemy+ Annual..', amount: -8000, time: '03:30 PM', icon: 'play-circle' },
  { id: '3', category: 'Food', description: 'Buy a noodles', amount: -3200, time: '07:30 PM', icon: 'cutlery' },
];

const HomeScreen = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState('Today');
  
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#FFBF00" barStyle="dark-content" />
      
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollViewContent}
      >
        <View style={styles.header}>
          <View style={styles.profileContainer}>
            <Image
              source={require('../assets/images/profile.png')}
              style={styles.profileImage}
            />
          </View>
          
          <View style={styles.monthSelector}>
            <FontAwesome name="check-circle" size={18} color="#00A86B" />
            <Text style={styles.month}> October</Text>
          </View>
          
          <TouchableOpacity style={styles.notificationContainer}>
            <FontAwesome name="bell" size={24} color="#00A86B" />
          </TouchableOpacity>
        </View>
        
        <View style={styles.balanceContainer}>
          <Text style={styles.balanceLabel}>Account Balance</Text>
          <Text style={styles.balance}>₦44,000</Text>
        </View>
        
        <View style={styles.statsContainer}>
          <TouchableOpacity style={[styles.statButton, styles.incomeButton]}>
            <View style={styles.statIconContainer}>
              <FontAwesome name="arrow-down" size={16} color="#00A86B" />
            </View>
            <View>
              <Text style={styles.statLabel}>Income</Text>
              <Text style={styles.statAmount}>₦50,000</Text>
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.statButton, styles.expenseButton]}>
            <View style={styles.statIconContainer}>
              <FontAwesome name="arrow-up" size={16} color="#FF4757" />
            </View>
            <View>
              <Text style={styles.statLabel}>Expenses</Text>
              <Text style={styles.statAmount}>₦12,000</Text>
            </View>
          </TouchableOpacity>
        </View>
        
        <View style={styles.chartSection}>
          <Text style={styles.chartTitle}>Spend Frequency</Text>
          
          <LineChart
            data={{
              labels: [],
              datasets: [{
                data: [20, 45, 28, 80, 99, 43, 50]
              }]
            }}
            width={width - 40}
            height={200}
            withDots={false}
            withShadow={false}
            withInnerLines={false}
            withOuterLines={false}
            withVerticalLines={false}
            withHorizontalLines={false}
            withVerticalLabels={false}
            withHorizontalLabels={false}
            chartConfig={{
              backgroundColor: '#FFBF00',
              backgroundGradientFrom: '#FFBF00',
              backgroundGradientTo: '#FFBF00',
              decimalPlaces: 0,
              color: () => '#00A86B',
              strokeWidth: 3,
              style: {
                borderRadius: 0,
              },
              propsForBackgroundLines: {
                stroke: 'transparent',
              },
            }}
            bezier
            style={styles.chart}
          />
          
          <View style={styles.chartTabsContainer}>
            <TouchableOpacity 
              style={[styles.chartTab, activeTab === 'Today' && styles.activeChartTab]} 
              onPress={() => setActiveTab('Today')}
            >
              <Text style={[styles.chartTabText, activeTab === 'Today' && styles.activeChartTabText]}>Today</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.chartTab, activeTab === 'Week' && styles.activeChartTab]} 
              onPress={() => setActiveTab('Week')}
            >
              <Text style={[styles.chartTabText, activeTab === 'Week' && styles.activeChartTabText]}>Week</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.chartTab, activeTab === 'Month' && styles.activeChartTab]} 
              onPress={() => setActiveTab('Month')}
            >
              <Text style={[styles.chartTabText, activeTab === 'Month' && styles.activeChartTabText]}>Month</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.chartTab, activeTab === 'Year' && styles.activeChartTab]} 
              onPress={() => setActiveTab('Year')}
            >
              <Text style={[styles.chartTabText, activeTab === 'Year' && styles.activeChartTabText]}>Year</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={styles.transactionsContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Transaction</Text>
            <TouchableOpacity style={styles.seeAllButton}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          {transactions.map(item => (
            <TouchableOpacity key={item.id} style={styles.transactionItem}>
              <View style={[styles.transactionIconContainer, getCategoryColor(item.category)]}>
                <FontAwesome name={getIconForCategory(item.category)} size={20} color="#FFFFFF" />
              </View>
              
              <View style={styles.transactionMid}>
                <Text style={styles.transactionCategory}>{item.category}</Text>
                <Text style={styles.transactionDescription}>{item.description}</Text>
              </View>
              
              <View style={styles.transactionRight}>
                <Text style={styles.transactionAmount}>- ₦{Math.abs(item.amount).toLocaleString()}</Text>
                <Text style={styles.transactionTime}>{item.time}</Text>
              </View>
            </TouchableOpacity>
          ))}
          
          <View style={styles.bottomSpacer} />
        </View>
      </ScrollView>
      
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <FontAwesome name="home" size={24} color="#00A86B" />
          <Text style={[styles.navText, styles.activeNavText]}>Home</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
  style={styles.navItem} 
  onPress={() => navigation.navigate('TransactionScreen')}
>
  <FontAwesome name="exchange" size={20} color="#AAAAAA" />
  <Text style={styles.navText}>Transaction</Text>
</TouchableOpacity>
        
        <TouchableOpacity style={styles.addButton}
        onPress={() => navigation.navigate('WalletBalanceScreen')}
        >
          <FontAwesome name="plus" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem}
        onPress={() => navigation.navigate('BudgetScreen')}
        >
          <FontAwesome name="pie-chart" size={20} color="#AAAAAA" />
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

// Helper functions for transaction icons and colors
const getIconForCategory = (category) => {
  switch(category) {
    case 'Shopping': return 'shopping-basket';
    case 'Subscription': return 'bookmark';
    case 'Food': return 'cutlery';
    case 'Stipend': return 'money';
    case 'Transportation': return 'car';
    default: return 'credit-card';
  }
};

const getCategoryColor = (category) => {
  switch(category) {
    case 'Shopping': return styles.orangeBackground;
    case 'Subscription': return styles.greenBackground;
    case 'Food': return styles.pinkBackground;
    case 'Stipend': return styles.purpleBackground;
    case 'Transportation': return styles.blueBackground;
    default: return styles.grayBackground;
  }
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFBF00',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#FFBF00',
  },
  scrollViewContent: {
    paddingBottom: 30,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
  },
  profileContainer: {
    height: 40,
    width: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#DDA0DD',
    overflow: 'hidden',
  },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: 18,
  },
  monthSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  month: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
  },
  notificationContainer: {
    height: 40,
    width: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 168, 107, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  balanceContainer: {
    alignItems: 'center',
    marginTop: 10,
  },
  balanceLabel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5,
  },
  balance: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#000',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 24,
    marginBottom: 10,
  },
  statButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 30,
    width: '48%',
  },
  incomeButton: {
    backgroundColor: '#E0F8E0',
  },
  expenseButton: {
    backgroundColor: '#FFE0E0',
  },
  statIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
  },
  statAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  chartSection: {
    marginTop: 20,
    paddingHorizontal: 16,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 0,
  },
  chartTabsContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 25,
    padding: 4,
    marginTop: 10,
  },
  chartTab: {
    paddingVertical: 6,
    paddingHorizontal: 20,
    borderRadius: 20,
    flex: 1,
    alignItems: 'center',
  },
  activeChartTab: {
    backgroundColor: '#FFFFFF',
  },
  chartTabText: {
    color: '#666',
    fontSize: 14,
  },
  activeChartTabText: {
    color: '#000',
    fontWeight: '500',
  },
  transactionsContainer: {
    marginTop: 20,
    paddingHorizontal: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  seeAllButton: {
    backgroundColor: '#E0F8E0',
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  seeAllText: {
    color: '#00A86B',
    fontSize: 14,
    fontWeight: '500',
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  transactionIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  orangeBackground: {
    backgroundColor: '#FFA500',
  },
  greenBackground: {
    backgroundColor: '#00A86B',
  },
  pinkBackground: {
    backgroundColor: '#FF6B81',
  },
  purpleBackground: {
    backgroundColor: '#9C27B0',
  },
  blueBackground: {
    backgroundColor: '#2196F3',
  },
  grayBackground: {
    backgroundColor: '#607D8B',
  },
  transactionMid: {
    flex: 1,
  },
  transactionCategory: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  transactionDescription: {
    fontSize: 14,
    color: '#666',
  },
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF4757',
    marginBottom: 4,
  },
  transactionTime: {
    fontSize: 13,
    color: '#888',
  },
  bottomSpacer: {
    height: 80,
  },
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
  activeNavText: {
    color: '#00A86B',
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

export default HomeScreen;