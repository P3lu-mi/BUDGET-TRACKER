import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Modal,
  StatusBar,
  SafeAreaView,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { FontAwesome } from '@expo/vector-icons';

const WalletBalanceScreen = () => {
  const navigation = useNavigation();
  const [balance, setBalance] = useState('');
  const [isModalVisible, setModalVisible] = useState(false);

  const handleNumberPress = (number) => {
    setBalance((prev) => {
      if (prev.length >= 10) return prev;
      if (number === '.' && prev.includes('.')) return prev;
      if (prev.includes('.')) {
        const [, decimal] = prev.split('.');
        if (decimal?.length >= 2) return prev;
      }
      return prev + number;
    });
  };

  const handleDelete = () => {
    setBalance(prev => prev.slice(0, -1));
  };

  const handleSubmit = () => {
    const numBalance = parseFloat(balance);
    if (balance && numBalance > 0) {
      setModalVisible(false);
      navigation.navigate('SuccessScreen');
    }
  };

  const renderNumpad = () => {
    const numbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0'];
    
    return (
      <View style={styles.numpadContainer}>
        <View style={styles.numpadGrid}>
          {numbers.map((num) => (
            <TouchableOpacity
              key={num}
              style={styles.numpadButton}
              onPress={() => handleNumberPress(num)}
            >
              <Text style={styles.numpadButtonText}>{num}</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity
            style={styles.numpadButton}
            onPress={handleDelete}
          >
            <FontAwesome name="backspace" size={24} color="#000" />
          </TouchableOpacity>
        </View>
        
        <TouchableOpacity
          style={[styles.modalSubmitButton, !balance && styles.modalSubmitButtonDisabled]}
          onPress={handleSubmit}
          disabled={!balance}
        >
          <Text style={styles.modalSubmitButtonText}>Confirm</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#FFBF00" barStyle="dark-content" />
      
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <FontAwesome name="arrow-left" size={20} color="#00A86B" />
        </TouchableOpacity>
        
        <Text style={styles.headerTitle}>Enter Wallet Balance</Text>
        
        <View style={styles.headerRight} />
      </View>
      
      <View style={styles.content}>
        <View style={styles.balanceContainer}>
          <Text style={styles.balanceLabel}>Your Balance</Text>
          
          <TouchableOpacity 
            style={[styles.balanceInput, balance && styles.balanceInputActive]}
            onPress={() => setModalVisible(true)}
            activeOpacity={0.8}
          >
            <Text style={[styles.balanceText, !balance && styles.balanceTextPlaceholder]}>
              {balance ? `₦${parseFloat(balance || '0').toLocaleString()}` : 'Tap to enter balance'}
            </Text>
          </TouchableOpacity>
          
          <View style={styles.balanceInfo}>
            <FontAwesome name="info-circle" size={16} color="#00A86B" />
            <Text style={styles.balanceInfoText}>
              This will help us track your spending
            </Text>
          </View>
        </View>
        
        <Image 
          source={require('../assets/images/wallet1.png')}
          style={styles.illustration}
          resizeMode="contain"
        />
        
        <TouchableOpacity
          style={[styles.continueButton, !balance && styles.continueButtonDisabled]}
          onPress={() => balance ? handleSubmit() : setModalVisible(true)}
          activeOpacity={0.8}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>

      {/* Numeric Keypad Modal */}
      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <TouchableOpacity 
                style={styles.modalCloseButton}
                onPress={() => setModalVisible(false)}
              >
                <FontAwesome name="times" size={20} color="#666" />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>Enter Balance</Text>
              <View style={styles.modalHeaderRight} />
            </View>
            
            <View style={styles.modalBalanceDisplay}>
              <Text style={styles.modalBalanceText}>
                {balance ? `₦${parseFloat(balance || '0').toLocaleString()}` : '₦0'}
              </Text>
            </View>
            
            {renderNumpad()}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFBF00',
  },
  illustration: {
    width: 300,
    height: 250,
    marginBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
  },
  headerRight: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    alignItems: 'center',
  },
  balanceContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 30,
  },
  balanceLabel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
  },
  balanceInput: {
    width: '100%',
    height: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
  },
  balanceInputActive: {
    borderColor: '#00A86B',
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  balanceText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
  },
  balanceTextPlaceholder: {
    color: '#666',
    fontSize: 16,
    fontWeight: 'normal',
  },
  balanceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  balanceInfoText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
  },
  continueButton: {
    width: '100%',
    height: 60,
    backgroundColor: '#00A86B',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 20,
  },
  continueButtonDisabled: {
    backgroundColor: 'rgba(0, 168, 107, 0.5)',
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  
  // Modal styles
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 30,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  modalCloseButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalHeaderRight: {
    width: 40,
  },
  modalBalanceDisplay: {
    padding: 24,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  modalBalanceText: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  numpadContainer: {
    padding: 16,
  },
  numpadGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  numpadButton: {
    width: '30%',
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  numpadButtonText: {
    fontSize: 28,
    fontWeight: '500',
  },
  modalSubmitButton: {
    width: '100%',
    height: 60,
    backgroundColor: '#00A86B',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  modalSubmitButtonDisabled: {
    backgroundColor: 'rgba(0, 168, 107, 0.5)',
  },
  modalSubmitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default WalletBalanceScreen;