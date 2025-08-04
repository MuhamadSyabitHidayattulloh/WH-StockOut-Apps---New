// API Configuration
const API_BASE_URL = 'https://your-api-server.com/api';

// API Endpoints
export const loginApi = `${API_BASE_URL}/auth/login`;
export const registerAccountAPI = `${API_BASE_URL}/auth/register`;
export const checkUserIDAPI = `${API_BASE_URL}/auth/check-user`;

// Stock Management APIs
export const stockoutAPI = `${API_BASE_URL}/stockout`;
export const stockItemsAPI = `${API_BASE_URL}/stock/items`;
export const updateStockAPI = `${API_BASE_URL}/stock/update`;

// Work Instruction APIs
export const workInstructionsAPI = `${API_BASE_URL}/work-instructions`;
export const updateWorkInstructionAPI = `${API_BASE_URL}/work-instructions/update`;

// CIGMA APIs
export const cigmaItemsAPI = `${API_BASE_URL}/cigma/items`;
export const updateCigmaStatusAPI = `${API_BASE_URL}/cigma/update-status`;

// Shopping List APIs
export const shoppingListAPI = `${API_BASE_URL}/shopping-list`;
export const addShoppingItemAPI = `${API_BASE_URL}/shopping-list/add`;
export const updateShoppingItemAPI = `${API_BASE_URL}/shopping-list/update`;
export const deleteShoppingItemAPI = `${API_BASE_URL}/shopping-list/delete`;

// Camera/Scanning APIs
export const scanBarcodeAPI = `${API_BASE_URL}/scan/barcode`;
export const scanQRCodeAPI = `${API_BASE_URL}/scan/qr-code`;

// User Profile APIs
export const getUserProfileAPI = `${API_BASE_URL}/user/profile`;
export const updateUserProfileAPI = `${API_BASE_URL}/user/update-profile`;

// Default headers for API requests
export const defaultHeaders = {
  'Content-Type': 'application/json',
  'Accept': 'application/json',
};

// API request helper function
export const apiRequest = async (url: string, options: RequestInit = {}) => {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API request error:', error);
    throw error;
  }
};

export default {
  loginApi,
  registerAccountAPI,
  checkUserIDAPI,
  stockoutAPI,
  stockItemsAPI,
  updateStockAPI,
  workInstructionsAPI,
  updateWorkInstructionAPI,
  cigmaItemsAPI,
  updateCigmaStatusAPI,
  shoppingListAPI,
  addShoppingItemAPI,
  updateShoppingItemAPI,
  deleteShoppingItemAPI,
  scanBarcodeAPI,
  scanQRCodeAPI,
  getUserProfileAPI,
  updateUserProfileAPI,
  apiRequest,
};

