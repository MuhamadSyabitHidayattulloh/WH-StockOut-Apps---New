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
} from 'react-native';
import { BlurView } from '@react-native-community/blur';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface WInstructionProps {
  navigation: any;
  onLogout: () => void;
}

interface InstructionItem {
  id: string;
  workOrder: string;
  partNumber: string;
  description: string;
  quantity: number;
  location: string;
  instructions: string[];
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'in-progress' | 'completed';
}

const WInstruction: React.FC<WInstructionProps> = ({ navigation, onLogout }) => {
  const [searchText, setSearchText] = useState('');
  const [instructions, setInstructions] = useState<InstructionItem[]>([]);
  const [filteredInstructions, setFilteredInstructions] = useState<InstructionItem[]>([]);
  const [selectedInstruction, setSelectedInstruction] = useState<InstructionItem | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadInstructions();
  }, []);

  useEffect(() => {
    filterInstructions();
  }, [searchText, instructions]);

  const loadInstructions = async () => {
    setIsLoading(true);
    try {
      // Simulate loading instructions from API
      const mockData: InstructionItem[] = [
        {
          id: '1',
          workOrder: 'WO-2025-001',
          partNumber: 'P001-ABC',
          description: 'Engine Component A',
          quantity: 5,
          location: 'A-01-05',
          instructions: [
            'Check part condition before stock out',
            'Verify serial numbers match work order',
            'Use proper handling equipment',
            'Update inventory system immediately',
          ],
          priority: 'high',
          status: 'pending',
        },
        {
          id: '2',
          workOrder: 'WO-2025-002',
          partNumber: 'P002-DEF',
          description: 'Brake Pad Set',
          quantity: 3,
          location: 'B-02-03',
          instructions: [
            'Inspect packaging for damage',
            'Confirm part compatibility',
            'Record batch number',
          ],
          priority: 'medium',
          status: 'in-progress',
        },
        {
          id: '3',
          workOrder: 'WO-2025-003',
          partNumber: 'P003-GHI',
          description: 'Air Filter',
          quantity: 10,
          location: 'C-01-02',
          instructions: [
            'Check expiration date',
            'Verify part specifications',
            'Store in clean environment',
          ],
          priority: 'low',
          status: 'completed',
        },
      ];
      setInstructions(mockData);
    } catch (error) {
      console.log('Error loading instructions:', error);
      Alert.alert('Error', 'Failed to load instructions');
    } finally {
      setIsLoading(false);
    }
  };

  const filterInstructions = () => {
    if (searchText.trim() === '') {
      setFilteredInstructions(instructions);
    } else {
      const filtered = instructions.filter(
        item =>
          item.workOrder.toLowerCase().includes(searchText.toLowerCase()) ||
          item.partNumber.toLowerCase().includes(searchText.toLowerCase()) ||
          item.description.toLowerCase().includes(searchText.toLowerCase())
      );
      setFilteredInstructions(filtered);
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return '#4CAF50';
      case 'in-progress':
        return '#2196F3';
      default:
        return '#FF9800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return 'check-circle';
      case 'in-progress':
        return 'autorenew';
      default:
        return 'schedule';
    }
  };

  const handleViewInstructions = (item: InstructionItem) => {
    setSelectedInstruction(item);
    setModalVisible(true);
  };

  const handleUpdateStatus = (item: InstructionItem, newStatus: InstructionItem['status']) => {
    const updatedInstructions = instructions.map(instruction =>
      instruction.id === item.id
        ? { ...instruction, status: newStatus }
        : instruction
    );
    setInstructions(updatedInstructions);
    setModalVisible(false);
    Alert.alert('Success', `Status updated to ${newStatus}`);
  };

  const renderInstructionCard = (item: InstructionItem) => (
    <View key={item.id} style={styles.itemContainer}>
      <BlurView
        style={styles.itemCard}
        blurType="light"
        blurAmount={10}
        reducedTransparencyFallbackColor="rgba(255, 255, 255, 0.1)"
      >
        <View style={styles.itemHeader}>
          <View style={styles.itemInfo}>
            <Text style={styles.workOrder}>{item.workOrder}</Text>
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
            <Icon name="assignment" size={16} color="rgba(255, 255, 255, 0.7)" />
            <Text style={styles.detailText}>Instructions: {item.instructions.length} steps</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.viewButton}
          onPress={() => handleViewInstructions(item)}
        >
          <Icon name="visibility" size={20} color="#ffffff" />
          <Text style={styles.viewButtonText}>View Instructions</Text>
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
          <Text style={styles.headerTitle}>Stock Out With Instruction</Text>
          <TouchableOpacity style={styles.menuButton}>
            <Icon name="more-vert" size={24} color="#ffffff" />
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
            placeholder="Search by work order, part number..."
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

      {/* Instructions List */}
      <ScrollView
        style={styles.listContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={loadInstructions}
            tintColor="#ffffff"
          />
        }
      >
        {filteredInstructions.length > 0 ? (
          filteredInstructions.map(renderInstructionCard)
        ) : (
          <View style={styles.emptyContainer}>
            <BlurView
              style={styles.emptyCard}
              blurType="light"
              blurAmount={10}
              reducedTransparencyFallbackColor="rgba(255, 255, 255, 0.1)"
            >
              <Icon name="assignment" size={60} color="rgba(255, 255, 255, 0.5)" />
              <Text style={styles.emptyTitle}>No Instructions Found</Text>
              <Text style={styles.emptyText}>
                {searchText ? 'Try adjusting your search criteria' : 'No work instructions available'}
              </Text>
            </BlurView>
          </View>
        )}
      </ScrollView>

      {/* Instruction Detail Modal */}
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
              {selectedInstruction && (
                <>
                  <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>{selectedInstruction.workOrder}</Text>
                    <TouchableOpacity
                      style={styles.closeButton}
                      onPress={() => setModalVisible(false)}
                    >
                      <Icon name="close" size={24} color="#ffffff" />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.modalBody}>
                    <Text style={styles.modalPartNumber}>{selectedInstruction.partNumber}</Text>
                    <Text style={styles.modalDescription}>{selectedInstruction.description}</Text>
                    
                    <Text style={styles.instructionsTitle}>Instructions:</Text>
                    {selectedInstruction.instructions.map((instruction, index) => (
                      <View key={index} style={styles.instructionItem}>
                        <Text style={styles.instructionNumber}>{index + 1}.</Text>
                        <Text style={styles.instructionText}>{instruction}</Text>
                      </View>
                    ))}
                  </View>

                  <View style={styles.modalActions}>
                    {selectedInstruction.status === 'pending' && (
                      <TouchableOpacity
                        style={[styles.actionButton, { backgroundColor: '#2196F3' }]}
                        onPress={() => handleUpdateStatus(selectedInstruction, 'in-progress')}
                      >
                        <Text style={styles.actionButtonText}>Start Work</Text>
                      </TouchableOpacity>
                    )}
                    {selectedInstruction.status === 'in-progress' && (
                      <TouchableOpacity
                        style={[styles.actionButton, { backgroundColor: '#4CAF50' }]}
                        onPress={() => handleUpdateStatus(selectedInstruction, 'completed')}
                      >
                        <Text style={styles.actionButtonText}>Complete</Text>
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
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    flex: 1,
    textAlign: 'center',
  },
  menuButton: {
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
  workOrder: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4CAF50',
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
    color: '#4CAF50',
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

export default WInstruction;

