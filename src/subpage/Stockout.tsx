import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  TextInput,
  Alert,
  FlatList,
} from 'react-native';
import { BlurView } from '@react-native-community/blur';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface StockoutProps {
  navigation: any;
}

interface StockItem {
  id: string;
  partNumber: string;
  description: string;
  quantity: number;
  location: string;
  status: 'pending' | 'completed' | 'error';
}

const Stockout: React.FC<StockoutProps> = ({ navigation }) => {
  const [searchText, setSearchText] = useState('');
  const [stockItems, setStockItems] = useState<StockItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<StockItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadStockItems();
  }, []);

  useEffect(() => {
    filterItems();
  }, [searchText, stockItems]);

  const loadStockItems = async () => {
    setIsLoading(true);
    try {
      // Simulate loading stock items from API or local storage
      const mockData: StockItem[] = [
        {
          id: '1',
          partNumber: 'P001-ABC',
          description: 'Engine Component A',
          quantity: 25,
          location: 'A-01-05',
          status: 'pending',
        },
        {
          id: '2',
          partNumber: 'P002-DEF',
          description: 'Brake Pad Set',
          quantity: 12,
          location: 'B-02-03',
          status: 'completed',
        },
        {
          id: '3',
          partNumber: 'P003-GHI',
          description: 'Air Filter',
          quantity: 8,
          location: 'C-01-02',
          status: 'pending',
        },
      ];
      setStockItems(mockData);
    } catch (error) {
      console.log('Error loading stock items:', error);
      Alert.alert('Error', 'Failed to load stock items');
    } finally {
      setIsLoading(false);
    }
  };

  const filterItems = () => {
    if (searchText.trim() === '') {
      setFilteredItems(stockItems);
    } else {
      const filtered = stockItems.filter(
        item =>
          item.partNumber.toLowerCase().includes(searchText.toLowerCase()) ||
          item.description.toLowerCase().includes(searchText.toLowerCase()) ||
          item.location.toLowerCase().includes(searchText.toLowerCase())
      );
      setFilteredItems(filtered);
    }
  };

  const handleStockOut = (item: StockItem) => {
    Alert.alert(
      'Stock Out Confirmation',
      `Are you sure you want to stock out ${item.partNumber}?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Confirm',
          onPress: () => processStockOut(item),
        },
      ]
    );
  };

  const processStockOut = (item: StockItem) => {
    // Update item status
    const updatedItems = stockItems.map(stockItem =>
      stockItem.id === item.id
        ? { ...stockItem, status: 'completed' as const }
        : stockItem
    );
    setStockItems(updatedItems);
    Alert.alert('Success', 'Item has been stocked out successfully');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return '#4CAF50';
      case 'error':
        return '#F44336';
      default:
        return '#FF9800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return 'check-circle';
      case 'error':
        return 'error';
      default:
        return 'schedule';
    }
  };

  const renderStockItem = ({ item }: { item: StockItem }) => (
    <View style={styles.itemContainer}>
      <BlurView
        style={styles.itemCard}
        blurType="light"
        blurAmount={10}
        reducedTransparencyFallbackColor="rgba(255, 255, 255, 0.1)"
      >
        <View style={styles.itemHeader}>
          <View style={styles.itemInfo}>
            <Text style={styles.partNumber}>{item.partNumber}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
            <Icon name={getStatusIcon(item.status)} size={16} color="#ffffff" />
          </View>
        </View>
        
        <View style={styles.itemDetails}>
          <View style={styles.detailRow}>
            <Icon name="location-on" size={16} color="rgba(255, 255, 255, 0.7)" />
            <Text style={styles.detailText}>Location: {item.location}</Text>
          </View>
          <View style={styles.detailRow}>
            <Icon name="inventory" size={16} color="rgba(255, 255, 255, 0.7)" />
            <Text style={styles.detailText}>Quantity: {item.quantity}</Text>
          </View>
        </View>

        {item.status === 'pending' && (
          <TouchableOpacity
            style={styles.stockOutButton}
            onPress={() => handleStockOut(item)}
          >
            <Icon name="output" size={20} color="#ffffff" />
            <Text style={styles.stockOutButtonText}>Stock Out</Text>
          </TouchableOpacity>
        )}
      </BlurView>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      {/* Background Gradient */}
      <View style={styles.backgroundGradient} />
      
      {/* Header */}
      <View style={styles.header}>
        <BlurView
          style={styles.headerCard}
          blurType="light"
          blurAmount={10}
          reducedTransparencyFallbackColor="rgba(255, 255, 255, 0.1)"
        >
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Icon name="arrow-back" size={24} color="#ffffff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Stock Out Part WH</Text>
          <TouchableOpacity style={styles.scanButton}>
            <Icon name="qr-code-scanner" size={24} color="#ffffff" />
          </TouchableOpacity>
        </BlurView>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <BlurView
          style={styles.searchCard}
          blurType="light"
          blurAmount={10}
          reducedTransparencyFallbackColor="rgba(255, 255, 255, 0.1)"
        >
          <Icon name="search" size={20} color="rgba(255, 255, 255, 0.7)" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by part number, description, or location..."
            value={searchText}
            onChangeText={setSearchText}
            placeholderTextColor="rgba(255, 255, 255, 0.7)"
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => setSearchText('')}>
              <Icon name="clear" size={20} color="rgba(255, 255, 255, 0.7)" />
            </TouchableOpacity>
          )}
        </BlurView>
      </View>

      {/* Stock Items List */}
      <FlatList
        data={filteredItems}
        renderItem={renderStockItem}
        keyExtractor={item => item.id}
        style={styles.listContainer}
        showsVerticalScrollIndicator={false}
        refreshing={isLoading}
        onRefresh={loadStockItems}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <BlurView
              style={styles.emptyCard}
              blurType="light"
              blurAmount={10}
              reducedTransparencyFallbackColor="rgba(255, 255, 255, 0.1)"
            >
              <Icon name="inventory-2" size={60} color="rgba(255, 255, 255, 0.5)" />
              <Text style={styles.emptyTitle}>No Items Found</Text>
              <Text style={styles.emptyText}>
                {searchText ? 'Try adjusting your search criteria' : 'No stock items available'}
              </Text>
            </BlurView>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  backgroundGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  headerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    flex: 1,
    textAlign: 'center',
  },
  scanButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  searchCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: '#ffffff',
    fontSize: 16,
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  itemContainer: {
    marginBottom: 15,
  },
  itemCard: {
    padding: 20,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  itemInfo: {
    flex: 1,
  },
  partNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5,
  },
  description: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  statusBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  itemDetails: {
    marginBottom: 15,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  detailText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    marginLeft: 8,
  },
  stockOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(76, 175, 80, 0.8)',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: 'rgba(76, 175, 80, 1)',
  },
  stockOutButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
  emptyCard: {
    alignItems: 'center',
    padding: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: 15,
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
  },
});

export default Stockout;

