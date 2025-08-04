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
  Modal,
  RefreshControl,
  Switch,
} from 'react-native';
import { BlurView } from '@react-native-community/blur';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface ShoppingListProps {
  navigation: any;
}

interface ShoppingItem {
  id: string;
  name: string;
  partNumber?: string;
  quantity: number;
  unit: string;
  category: 'parts' | 'tools' | 'supplies' | 'maintenance';
  priority: 'high' | 'medium' | 'low';
  isCompleted: boolean;
  notes?: string;
  addedDate: string;
}

const ShoppingList: React.FC<ShoppingListProps> = ({ navigation }) => {
  const [searchText, setSearchText] = useState('');
  const [shoppingItems, setShoppingItems] = useState<ShoppingItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<ShoppingItem[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [addItemModalVisible, setAddItemModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ShoppingItem | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showCompleted, setShowCompleted] = useState(true);

  // New item form state
  const [newItemName, setNewItemName] = useState('');
  const [newItemPartNumber, setNewItemPartNumber] = useState('');
  const [newItemQuantity, setNewItemQuantity] = useState('1');
  const [newItemUnit, setNewItemUnit] = useState('pcs');
  const [newItemCategory, setNewItemCategory] = useState<ShoppingItem['category']>('parts');
  const [newItemPriority, setNewItemPriority] = useState<ShoppingItem['priority']>('medium');
  const [newItemNotes, setNewItemNotes] = useState('');

  useEffect(() => {
    loadShoppingItems();
  }, []);

  useEffect(() => {
    filterItems();
  }, [searchText, shoppingItems, showCompleted]);

  const loadShoppingItems = async () => {
    setIsLoading(true);
    try {
      // Try to load from AsyncStorage first
      const savedItems = await AsyncStorage.getItem('shoppingItems');
      if (savedItems) {
        setShoppingItems(JSON.parse(savedItems));
      } else {
        // Load mock data if no saved items
        const mockData: ShoppingItem[] = [
          {
            id: '1',
            name: 'Engine Oil Filter',
            partNumber: 'OF-001',
            quantity: 10,
            unit: 'pcs',
            category: 'parts',
            priority: 'high',
            isCompleted: false,
            notes: 'For maintenance schedule',
            addedDate: '2025-08-04',
          },
          {
            id: '2',
            name: 'Brake Fluid',
            partNumber: 'BF-002',
            quantity: 5,
            unit: 'liters',
            category: 'supplies',
            priority: 'medium',
            isCompleted: true,
            addedDate: '2025-08-03',
          },
          {
            id: '3',
            name: 'Torque Wrench',
            quantity: 2,
            unit: 'pcs',
            category: 'tools',
            priority: 'low',
            isCompleted: false,
            notes: 'For assembly line',
            addedDate: '2025-08-02',
          },
        ];
        setShoppingItems(mockData);
        await AsyncStorage.setItem('shoppingItems', JSON.stringify(mockData));
      }
    } catch (error) {
      console.log('Error loading shopping items:', error);
      Alert.alert('Error', 'Failed to load shopping items');
    } finally {
      setIsLoading(false);
    }
  };

  const saveShoppingItems = async (items: ShoppingItem[]) => {
    try {
      await AsyncStorage.setItem('shoppingItems', JSON.stringify(items));
    } catch (error) {
      console.log('Error saving shopping items:', error);
    }
  };

  const filterItems = () => {
    let filtered = shoppingItems;

    if (!showCompleted) {
      filtered = filtered.filter(item => !item.isCompleted);
    }

    if (searchText.trim() !== '') {
      filtered = filtered.filter(
        item =>
          item.name.toLowerCase().includes(searchText.toLowerCase()) ||
          (item.partNumber && item.partNumber.toLowerCase().includes(searchText.toLowerCase())) ||
          item.category.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    setFilteredItems(filtered);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'parts':
        return '#2196F3';
      case 'tools':
        return '#FF9800';
      case 'supplies':
        return '#4CAF50';
      case 'maintenance':
        return '#9C27B0';
      default:
        return '#757575';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return '#F44336';
      case 'medium':
        return '#FF9800';
      default:
        return '#4CAF50';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'parts':
        return 'build';
      case 'tools':
        return 'build-circle';
      case 'supplies':
        return 'local-gas-station';
      case 'maintenance':
        return 'settings';
      default:
        return 'shopping-cart';
    }
  };

  const toggleItemCompletion = async (item: ShoppingItem) => {
    const updatedItems = shoppingItems.map(shoppingItem =>
      shoppingItem.id === item.id
        ? { ...shoppingItem, isCompleted: !shoppingItem.isCompleted }
        : shoppingItem
    );
    setShoppingItems(updatedItems);
    await saveShoppingItems(updatedItems);
  };

  const deleteItem = async (item: ShoppingItem) => {
    Alert.alert(
      'Delete Item',
      `Are you sure you want to delete "${item.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const updatedItems = shoppingItems.filter(shoppingItem => shoppingItem.id !== item.id);
            setShoppingItems(updatedItems);
            await saveShoppingItems(updatedItems);
            setModalVisible(false);
          },
        },
      ]
    );
  };

  const addNewItem = async () => {
    if (!newItemName.trim()) {
      Alert.alert('Error', 'Please enter item name');
      return;
    }

    const newItem: ShoppingItem = {
      id: Date.now().toString(),
      name: newItemName.trim(),
      partNumber: newItemPartNumber.trim() || undefined,
      quantity: parseInt(newItemQuantity) || 1,
      unit: newItemUnit,
      category: newItemCategory,
      priority: newItemPriority,
      isCompleted: false,
      notes: newItemNotes.trim() || undefined,
      addedDate: new Date().toISOString().split('T')[0],
    };

    const updatedItems = [...shoppingItems, newItem];
    setShoppingItems(updatedItems);
    await saveShoppingItems(updatedItems);

    // Reset form
    setNewItemName('');
    setNewItemPartNumber('');
    setNewItemQuantity('1');
    setNewItemUnit('pcs');
    setNewItemCategory('parts');
    setNewItemPriority('medium');
    setNewItemNotes('');
    setAddItemModalVisible(false);

    Alert.alert('Success', 'Item added to shopping list');
  };

  const renderShoppingItem = (item: ShoppingItem) => (
    <View key={item.id} style={styles.itemContainer}>
      <BlurView
        style={[styles.itemCard, item.isCompleted && styles.completedCard]}
        blurType="light"
        blurAmount={10}
        reducedTransparencyFallbackColor="rgba(255, 255, 255, 0.1)"
      >
        <View style={styles.itemHeader}>
          <TouchableOpacity
            style={styles.checkboxContainer}
            onPress={() => toggleItemCompletion(item)}
          >
            <Icon
              name={item.isCompleted ? 'check-box' : 'check-box-outline-blank'}
              size={24}
              color={item.isCompleted ? '#4CAF50' : 'rgba(255, 255, 255, 0.7)'}
            />
          </TouchableOpacity>
          
          <View style={styles.itemInfo}>
            <Text style={[styles.itemName, item.isCompleted && styles.completedText]}>
              {item.name}
            </Text>
            {item.partNumber && (
              <Text style={[styles.partNumber, item.isCompleted && styles.completedText]}>
                {item.partNumber}
              </Text>
            )}
          </View>
          
          <View style={styles.badgeContainer}>
            <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(item.category) }]}>
              <Icon name={getCategoryIcon(item.category)} size={16} color="#ffffff" />
            </View>
            <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(item.priority) }]}>
              <Text style={styles.badgeText}>{item.priority.charAt(0).toUpperCase()}</Text>
            </View>
          </View>
        </View>
        
        <View style={styles.itemDetails}>
          <View style={styles.detailRow}>
            <Icon name="inventory" size={16} color="rgba(255, 255, 255, 0.7)" />
            <Text style={styles.detailText}>
              Quantity: {item.quantity} {item.unit}
            </Text>
          </View>
          <View style={styles.detailRow}>
            <Icon name="schedule" size={16} color="rgba(255, 255, 255, 0.7)" />
            <Text style={styles.detailText}>Added: {item.addedDate}</Text>
          </View>
          {item.notes && (
            <View style={styles.detailRow}>
              <Icon name="note" size={16} color="rgba(255, 255, 255, 0.7)" />
              <Text style={styles.detailText}>{item.notes}</Text>
            </View>
          )}
        </View>

        <TouchableOpacity
          style={styles.viewButton}
          onPress={() => {
            setSelectedItem(item);
            setModalVisible(true);
          }}
        >
          <Icon name="more-horiz" size={20} color="#ffffff" />
        </TouchableOpacity>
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
          <Text style={styles.headerTitle}>Shopping List</Text>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => setAddItemModalVisible(true)}
          >
            <Icon name="add" size={24} color="#ffffff" />
          </TouchableOpacity>
        </BlurView>
      </View>

      {/* Controls */}
      <View style={styles.controlsContainer}>
        <BlurView
          style={styles.controlsCard}
          blurType="light"
          blurAmount={10}
          reducedTransparencyFallbackColor="rgba(255, 255, 255, 0.1)"
        >
          <View style={styles.searchContainer}>
            <Icon name="search" size={20} color="rgba(255, 255, 255, 0.7)" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search items..."
              value={searchText}
              onChangeText={setSearchText}
              placeholderTextColor="rgba(255, 255, 255, 0.7)"
            />
            {searchText.length > 0 && (
              <TouchableOpacity onPress={() => setSearchText('')}>
                <Icon name="clear" size={20} color="rgba(255, 255, 255, 0.7)" />
              </TouchableOpacity>
            )}
          </View>
          
          <View style={styles.toggleContainer}>
            <Text style={styles.toggleLabel}>Show Completed</Text>
            <Switch
              value={showCompleted}
              onValueChange={setShowCompleted}
              trackColor={{ false: 'rgba(255, 255, 255, 0.3)', true: '#4CAF50' }}
              thumbColor="#ffffff"
            />
          </View>
        </BlurView>
      </View>

      {/* Shopping Items List */}
      <ScrollView
        style={styles.listContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={loadShoppingItems}
            tintColor="#ffffff"
          />
        }
      >
        {filteredItems.length > 0 ? (
          filteredItems.map(renderShoppingItem)
        ) : (
          <View style={styles.emptyContainer}>
            <BlurView
              style={styles.emptyCard}
              blurType="light"
              blurAmount={10}
              reducedTransparencyFallbackColor="rgba(255, 255, 255, 0.1)"
            >
              <Icon name="shopping-cart" size={60} color="rgba(255, 255, 255, 0.5)" />
              <Text style={styles.emptyTitle}>No Items Found</Text>
              <Text style={styles.emptyText}>
                {searchText ? 'Try adjusting your search criteria' : 'Your shopping list is empty'}
              </Text>
            </BlurView>
          </View>
        )}
      </ScrollView>

      {/* Item Detail Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <BlurView
            style={styles.modalContainer}
            blurType="dark"
            blurAmount={10}
            reducedTransparencyFallbackColor="rgba(0, 0, 0, 0.5)"
          >
            <View style={styles.modalContent}>
              {selectedItem && (
                <>
                  <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>{selectedItem.name}</Text>
                    <TouchableOpacity
                      style={styles.closeButton}
                      onPress={() => setModalVisible(false)}
                    >
                      <Icon name="close" size={24} color="#ffffff" />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.modalBody}>
                    {selectedItem.partNumber && (
                      <Text style={styles.modalPartNumber}>{selectedItem.partNumber}</Text>
                    )}
                    
                    <View style={styles.modalDetailsGrid}>
                      <View style={styles.modalDetailItem}>
                        <Text style={styles.modalDetailLabel}>Quantity:</Text>
                        <Text style={styles.modalDetailValue}>
                          {selectedItem.quantity} {selectedItem.unit}
                        </Text>
                      </View>
                      <View style={styles.modalDetailItem}>
                        <Text style={styles.modalDetailLabel}>Category:</Text>
                        <Text style={styles.modalDetailValue}>{selectedItem.category}</Text>
                      </View>
                      <View style={styles.modalDetailItem}>
                        <Text style={styles.modalDetailLabel}>Priority:</Text>
                        <Text style={styles.modalDetailValue}>{selectedItem.priority}</Text>
                      </View>
                      <View style={styles.modalDetailItem}>
                        <Text style={styles.modalDetailLabel}>Status:</Text>
                        <Text style={styles.modalDetailValue}>
                          {selectedItem.isCompleted ? 'Completed' : 'Pending'}
                        </Text>
                      </View>
                    </View>
                    
                    {selectedItem.notes && (
                      <>
                        <Text style={styles.notesTitle}>Notes:</Text>
                        <Text style={styles.notesText}>{selectedItem.notes}</Text>
                      </>
                    )}
                  </View>

                  <View style={styles.modalActions}>
                    <TouchableOpacity
                      style={[styles.actionButton, { backgroundColor: selectedItem.isCompleted ? '#FF9800' : '#4CAF50' }]}
                      onPress={() => {
                        toggleItemCompletion(selectedItem);
                        setModalVisible(false);
                      }}
                    >
                      <Text style={styles.actionButtonText}>
                        {selectedItem.isCompleted ? 'Mark Pending' : 'Mark Complete'}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[styles.actionButton, { backgroundColor: '#F44336' }]}
                      onPress={() => deleteItem(selectedItem)}
                    >
                      <Text style={styles.actionButtonText}>Delete</Text>
                    </TouchableOpacity>
                  </View>
                </>
              )}
            </View>
          </BlurView>
        </View>
      </Modal>

      {/* Add Item Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={addItemModalVisible}
        onRequestClose={() => setAddItemModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <BlurView
            style={styles.modalContainer}
            blurType="dark"
            blurAmount={10}
            reducedTransparencyFallbackColor="rgba(0, 0, 0, 0.5)"
          >
            <ScrollView style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Add New Item</Text>
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setAddItemModalVisible(false)}
                >
                  <Icon name="close" size={24} color="#ffffff" />
                </TouchableOpacity>
              </View>

              <View style={styles.formContainer}>
                <View style={styles.inputContainer}>
                  <Text style={styles.inputLabel}>Item Name *</Text>
                  <TextInput
                    style={styles.textInput}
                    placeholder="Enter item name"
                    value={newItemName}
                    onChangeText={setNewItemName}
                    placeholderTextColor="rgba(255, 255, 255, 0.7)"
                  />
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.inputLabel}>Part Number</Text>
                  <TextInput
                    style={styles.textInput}
                    placeholder="Enter part number (optional)"
                    value={newItemPartNumber}
                    onChangeText={setNewItemPartNumber}
                    placeholderTextColor="rgba(255, 255, 255, 0.7)"
                  />
                </View>

                <View style={styles.rowContainer}>
                  <View style={[styles.inputContainer, { flex: 1, marginRight: 10 }]}>
                    <Text style={styles.inputLabel}>Quantity</Text>
                    <TextInput
                      style={styles.textInput}
                      placeholder="1"
                      value={newItemQuantity}
                      onChangeText={setNewItemQuantity}
                      keyboardType="numeric"
                      placeholderTextColor="rgba(255, 255, 255, 0.7)"
                    />
                  </View>

                  <View style={[styles.inputContainer, { flex: 1, marginLeft: 10 }]}>
                    <Text style={styles.inputLabel}>Unit</Text>
                    <TextInput
                      style={styles.textInput}
                      placeholder="pcs"
                      value={newItemUnit}
                      onChangeText={setNewItemUnit}
                      placeholderTextColor="rgba(255, 255, 255, 0.7)"
                    />
                  </View>
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.inputLabel}>Notes</Text>
                  <TextInput
                    style={[styles.textInput, styles.textArea]}
                    placeholder="Additional notes (optional)"
                    value={newItemNotes}
                    onChangeText={setNewItemNotes}
                    multiline
                    numberOfLines={3}
                    placeholderTextColor="rgba(255, 255, 255, 0.7)"
                  />
                </View>
              </View>

              <View style={styles.modalActions}>
                <TouchableOpacity
                  style={[styles.actionButton, { backgroundColor: '#4CAF50' }]}
                  onPress={addNewItem}
                >
                  <Text style={styles.actionButtonText}>Add Item</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </BlurView>
        </View>
      </Modal>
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
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(76, 175, 80, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(76, 175, 80, 1)',
  },
  controlsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  controlsCard: {
    padding: 15,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: '#ffffff',
    fontSize: 16,
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  toggleLabel: {
    color: 'rgba(255, 255, 255, 0.8)',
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
  completedCard: {
    opacity: 0.7,
  },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  checkboxContainer: {
    marginRight: 15,
    paddingTop: 2,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 3,
  },
  partNumber: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  completedText: {
    textDecorationLine: 'line-through',
    opacity: 0.7,
  },
  badgeContainer: {
    alignItems: 'flex-end',
  },
  categoryBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  priorityBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#ffffff',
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
  viewButton: {
    alignSelf: 'flex-end',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    padding: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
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
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    width: '90%',
    maxHeight: '80%',
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  modalContent: {
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  modalBody: {
    marginBottom: 20,
  },
  modalPartNumber: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 20,
  },
  modalDetailsGrid: {
    marginBottom: 20,
  },
  modalDetailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  modalDetailLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  modalDetailValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  notesTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 10,
  },
  notesText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  actionButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    marginHorizontal: 5,
    marginVertical: 5,
  },
  actionButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  formContainer: {
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 15,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 15,
    color: '#ffffff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  rowContainer: {
    flexDirection: 'row',
  },
});

export default ShoppingList;

