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
} from 'react-native';
import { BlurView } from '@react-native-community/blur';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface WOInstructionProps {
  navigation: any;
}

interface CIGMAItem {
  id: string;
  cigmaCode: string;
  partNumber: string;
  description: string;
  quantity: number;
  location: string;
  customerOrder: string;
  deliveryDate: string;
  instructions: string[];
  priority: 'urgent' | 'high' | 'medium' | 'low';
  status: 'pending' | 'processing' | 'completed' | 'shipped';
}

const WOInstruction: React.FC<WOInstructionProps> = ({ navigation }) => {
  const [searchText, setSearchText] = useState('');
  const [cigmaItems, setCigmaItems] = useState<CIGMAItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<CIGMAItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<CIGMAItem | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadCIGMAItems();
  }, []);

  useEffect(() => {
    filterItems();
  }, [searchText, cigmaItems]);

  const loadCIGMAItems = async () => {
    setIsLoading(true);
    try {
      // Simulate loading CIGMA items from API
      const mockData: CIGMAItem[] = [
        {
          id: '1',
          cigmaCode: 'CIG-2025-001',
          partNumber: 'P001-CIGMA',
          description: 'CIGMA Engine Component',
          quantity: 15,
          location: 'CIGMA-A-01',
          customerOrder: 'CO-2025-001',
          deliveryDate: '2025-08-10',
          instructions: [
            'Verify CIGMA specifications',
            'Check quality control standards',
            'Prepare for customer shipment',
            'Update CIGMA tracking system',
            'Generate shipping documentation',
          ],
          priority: 'urgent',
          status: 'pending',
        },
        {
          id: '2',
          cigmaCode: 'CIG-2025-002',
          partNumber: 'P002-CIGMA',
          description: 'CIGMA Transmission Part',
          quantity: 8,
          location: 'CIGMA-B-02',
          customerOrder: 'CO-2025-002',
          deliveryDate: '2025-08-12',
          instructions: [
            'Inspect transmission compatibility',
            'Verify customer specifications',
            'Package according to CIGMA standards',
          ],
          priority: 'high',
          status: 'processing',
        },
        {
          id: '3',
          cigmaCode: 'CIG-2025-003',
          partNumber: 'P003-CIGMA',
          description: 'CIGMA Brake System',
          quantity: 20,
          location: 'CIGMA-C-03',
          customerOrder: 'CO-2025-003',
          deliveryDate: '2025-08-15',
          instructions: [
            'Test brake system functionality',
            'Confirm safety standards',
            'Prepare installation guide',
          ],
          priority: 'medium',
          status: 'completed',
        },
      ];
      setCigmaItems(mockData);
    } catch (error) {
      console.log('Error loading CIGMA items:', error);
      Alert.alert('Error', 'Failed to load CIGMA items');
    } finally {
      setIsLoading(false);
    }
  };

  const filterItems = () => {
    if (searchText.trim() === '') {
      setFilteredItems(cigmaItems);
    } else {
      const filtered = cigmaItems.filter(
        item =>
          item.cigmaCode.toLowerCase().includes(searchText.toLowerCase()) ||
          item.partNumber.toLowerCase().includes(searchText.toLowerCase()) ||
          item.description.toLowerCase().includes(searchText.toLowerCase()) ||
          item.customerOrder.toLowerCase().includes(searchText.toLowerCase())
      );
      setFilteredItems(filtered);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return '#D32F2F';
      case 'high':
        return '#F44336';
      case 'medium':
        return '#FF9800';
      default:
        return '#4CAF50';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return '#4CAF50';
      case 'shipped':
        return '#2196F3';
      case 'processing':
        return '#FF9800';
      default:
        return '#9E9E9E';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return 'check-circle';
      case 'shipped':
        return 'local-shipping';
      case 'processing':
        return 'autorenew';
      default:
        return 'schedule';
    }
  };

  const handleViewDetails = (item: CIGMAItem) => {
    setSelectedItem(item);
    setModalVisible(true);
  };

  const handleUpdateStatus = (item: CIGMAItem, newStatus: CIGMAItem['status']) => {
    const updatedItems = cigmaItems.map(cigmaItem =>
      cigmaItem.id === item.id
        ? { ...cigmaItem, status: newStatus }
        : cigmaItem
    );
    setCigmaItems(updatedItems);
    setModalVisible(false);
    Alert.alert('Success', `CIGMA item status updated to ${newStatus}`);
  };

  const renderCIGMACard = (item: CIGMAItem) => (
    <View key={item.id} style={styles.itemContainer}>
      <BlurView
        style={styles.itemCard}
        blurType="light"
        blurAmount={10}
        reducedTransparencyFallbackColor="rgba(255, 255, 255, 0.1)"
      >
        <View style={styles.itemHeader}>
          <View style={styles.itemInfo}>
            <Text style={styles.cigmaCode}>{item.cigmaCode}</Text>
            <Text style={styles.partNumber}>{item.partNumber}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>
          <View style={styles.badgeContainer}>
            <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(item.priority) }]}>
              <Text style={styles.badgeText}>{item.priority.toUpperCase()}</Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
              <Icon name={getStatusIcon(item.status)} size={16} color="#ffffff" />
            </View>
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
          <View style={styles.detailRow}>
            <Icon name="shopping-cart" size={16} color="rgba(255, 255, 255, 0.7)" />
            <Text style={styles.detailText}>Order: {item.customerOrder}</Text>
          </View>
          <View style={styles.detailRow}>
            <Icon name="schedule" size={16} color="rgba(255, 255, 255, 0.7)" />
            <Text style={styles.detailText}>Delivery: {item.deliveryDate}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.viewButton}
          onPress={() => handleViewDetails(item)}
        >
          <Icon name="visibility" size={20} color="#ffffff" />
          <Text style={styles.viewButtonText}>View CIGMA Details</Text>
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
          <Text style={styles.headerTitle}>Stock Out CIGMA</Text>
          <TouchableOpacity style={styles.refreshButton} onPress={loadCIGMAItems}>
            <Icon name="refresh" size={24} color="#ffffff" />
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
            placeholder="Search CIGMA code, part number, order..."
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

      {/* CIGMA Items List */}
      <ScrollView
        style={styles.listContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={loadCIGMAItems}
            tintColor="#ffffff"
          />
        }
      >
        {filteredItems.length > 0 ? (
          filteredItems.map(renderCIGMACard)
        ) : (
          <View style={styles.emptyContainer}>
            <BlurView
              style={styles.emptyCard}
              blurType="light"
              blurAmount={10}
              reducedTransparencyFallbackColor="rgba(255, 255, 255, 0.1)"
            >
              <Icon name="business-center" size={60} color="rgba(255, 255, 255, 0.5)" />
              <Text style={styles.emptyTitle}>No CIGMA Items Found</Text>
              <Text style={styles.emptyText}>
                {searchText ? 'Try adjusting your search criteria' : 'No CIGMA items available'}
              </Text>
            </BlurView>
          </View>
        )}
      </ScrollView>

      {/* CIGMA Detail Modal */}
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
                    <Text style={styles.modalTitle}>{selectedItem.cigmaCode}</Text>
                    <TouchableOpacity
                      style={styles.closeButton}
                      onPress={() => setModalVisible(false)}
                    >
                      <Icon name="close" size={24} color="#ffffff" />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.modalBody}>
                    <Text style={styles.modalPartNumber}>{selectedItem.partNumber}</Text>
                    <Text style={styles.modalDescription}>{selectedItem.description}</Text>
                    
                    <View style={styles.modalDetailsGrid}>
                      <View style={styles.modalDetailItem}>
                        <Text style={styles.modalDetailLabel}>Customer Order:</Text>
                        <Text style={styles.modalDetailValue}>{selectedItem.customerOrder}</Text>
                      </View>
                      <View style={styles.modalDetailItem}>
                        <Text style={styles.modalDetailLabel}>Delivery Date:</Text>
                        <Text style={styles.modalDetailValue}>{selectedItem.deliveryDate}</Text>
                      </View>
                      <View style={styles.modalDetailItem}>
                        <Text style={styles.modalDetailLabel}>Location:</Text>
                        <Text style={styles.modalDetailValue}>{selectedItem.location}</Text>
                      </View>
                      <View style={styles.modalDetailItem}>
                        <Text style={styles.modalDetailLabel}>Quantity:</Text>
                        <Text style={styles.modalDetailValue}>{selectedItem.quantity}</Text>
                      </View>
                    </View>
                    
                    <Text style={styles.instructionsTitle}>CIGMA Instructions:</Text>
                    {selectedItem.instructions.map((instruction, index) => (
                      <View key={index} style={styles.instructionItem}>
                        <Text style={styles.instructionNumber}>{index + 1}.</Text>
                        <Text style={styles.instructionText}>{instruction}</Text>
                      </View>
                    ))}
                  </View>

                  <View style={styles.modalActions}>
                    {selectedItem.status === 'pending' && (
                      <TouchableOpacity
                        style={[styles.actionButton, { backgroundColor: '#FF9800' }]}
                        onPress={() => handleUpdateStatus(selectedItem, 'processing')}
                      >
                        <Text style={styles.actionButtonText}>Start Processing</Text>
                      </TouchableOpacity>
                    )}
                    {selectedItem.status === 'processing' && (
                      <TouchableOpacity
                        style={[styles.actionButton, { backgroundColor: '#4CAF50' }]}
                        onPress={() => handleUpdateStatus(selectedItem, 'completed')}
                      >
                        <Text style={styles.actionButtonText}>Mark Complete</Text>
                      </TouchableOpacity>
                    )}
                    {selectedItem.status === 'completed' && (
                      <TouchableOpacity
                        style={[styles.actionButton, { backgroundColor: '#2196F3' }]}
                        onPress={() => handleUpdateStatus(selectedItem, 'shipped')}
                      >
                        <Text style={styles.actionButtonText}>Ship Item</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </>
              )}
            </View>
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
  refreshButton: {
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
  cigmaCode: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 3,
  },
  partNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 3,
  },
  description: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  badgeContainer: {
    alignItems: 'flex-end',
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 5,
  },
  statusBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 10,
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(33, 150, 243, 0.8)',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: 'rgba(33, 150, 243, 1)',
  },
  viewButtonText: {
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
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5,
  },
  modalDescription: {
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
  instructionsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 15,
  },
  instructionItem: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  instructionNumber: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2196F3',
    marginRight: 10,
    minWidth: 20,
  },
  instructionText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    flex: 1,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  actionButton: {
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 12,
    marginHorizontal: 10,
  },
  actionButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default WOInstruction;

