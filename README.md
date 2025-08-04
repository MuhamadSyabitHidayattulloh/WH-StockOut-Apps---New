# WH Stockout Apps - React Native 19.1.1

Aplikasi WH Stockout yang dibangun ulang dengan React Native versi terbaru (19.1.1) menggunakan design modern glassmorphism dengan dukungan dark/light mode.

## 🚀 Features

### ✨ Modern Design
- **Glassmorphism UI**: Design modern dengan efek glass blur yang elegan
- **Dark/Light Mode**: Dukungan tema gelap dan terang dengan auto-detection
- **Responsive Layout**: Tampilan yang responsif untuk berbagai ukuran layar
- **Smooth Animations**: Animasi yang halus dan transisi yang mulus

### 🔐 Authentication
- **Login System**: Sistem login dengan validasi NPK dan password
- **Registration**: Pendaftaran akun baru dengan validasi data
- **Auto Login**: Penyimpanan session untuk login otomatis
- **Sound Effects**: Efek suara untuk feedback interaksi

### 📦 Stock Management
- **Stock Out Part WH**: Manajemen stock out untuk warehouse
- **Search & Filter**: Pencarian dan filter item berdasarkan kriteria
- **Real-time Status**: Update status real-time untuk setiap item
- **Barcode Scanner**: Integrasi scanner barcode/QR code

### 📋 Work Instructions
- **WInstruction**: Stock out dengan instruksi kerja detail
- **WOInstruction (CIGMA)**: Manajemen CIGMA dengan workflow khusus
- **Priority System**: Sistem prioritas untuk work order
- **Step-by-step Guide**: Panduan langkah demi langkah untuk setiap task

### 🛒 Shopping List
- **Item Management**: Manajemen daftar belanja dengan kategori
- **Completion Tracking**: Tracking item yang sudah selesai
- **Local Storage**: Penyimpanan lokal untuk offline access
- **Category Filter**: Filter berdasarkan kategori item

### 📱 Camera Integration
- **Full Camera Scan**: Interface kamera full-screen untuk scanning
- **Flash Control**: Kontrol flash untuk kondisi cahaya rendah
- **Auto Focus**: Auto focus untuk hasil scan yang optimal
- **Permission Handling**: Manajemen permission kamera yang proper

## 🛠 Tech Stack

### Core Technologies
- **React Native**: 19.1.1 (Latest)
- **TypeScript**: Type-safe development
- **React Navigation**: v6 untuk navigasi
- **UI Kitten**: Eva Design System

### Design & UI
- **@react-native-community/blur**: Glassmorphism effects
- **react-native-vector-icons**: Material Design Icons
- **react-native-linear-gradient**: Gradient backgrounds
- **Lottie React Native**: Smooth animations

### Storage & State
- **AsyncStorage**: Local data persistence
- **Context API**: Global state management
- **React Hooks**: Modern state management

### Camera & Media
- **react-native-vision-camera**: Advanced camera features
- **react-native-image-picker**: Image selection
- **react-native-sound**: Audio feedback

### Networking
- **Axios**: HTTP client untuk API calls
- **React Native Permissions**: Permission management

## 📱 Installation

### Prerequisites
- Node.js >= 18
- React Native CLI
- Android Studio (untuk Android)
- Xcode (untuk iOS)

### Setup Project

```bash
# Clone repository
git clone <repository-url>
cd WHStockoutApp

# Install dependencies
npm install --legacy-peer-deps

# Install iOS dependencies (iOS only)
cd ios && pod install && cd ..

# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios
```

### Environment Setup

1. **Android Setup**:
   - Install Android Studio
   - Setup Android SDK
   - Create AVD (Android Virtual Device)

2. **iOS Setup** (macOS only):
   - Install Xcode
   - Install iOS Simulator
   - Setup development certificates

## 🎨 Design System

### Glassmorphism Components
- `GlassCard`: Reusable glass card component
- `GlassButton`: Glass-style button dengan variants
- `GlassInput`: Input field dengan glass effect
- `GradientBackground`: Gradient background component

### Theme System
- **ThemeContext**: Global theme management
- **ThemeToggle**: Component untuk switch tema
- **Auto Theme**: Deteksi otomatis system theme
- **Persistent Theme**: Penyimpanan preferensi tema

### Color Palette
```typescript
// Light Theme
background: '#f8f9fa'
text: '#212529'
primary: '#007bff'
success: '#28a745'

// Dark Theme  
background: '#1a1a2e'
text: '#ffffff'
primary: '#3366ff'
success: '#00e096'
```

## 📁 Project Structure

```
WHStockoutApp/
├── src/
│   ├── api/                 # API configuration
│   ├── assets/             # Images, sounds, animations
│   ├── components/         # Reusable components
│   │   ├── GlassCard.tsx
│   │   ├── GlassButton.tsx
│   │   ├── GlassInput.tsx
│   │   └── ThemeToggle.tsx
│   ├── context/            # React Context
│   │   └── ThemeContext.tsx
│   ├── page/               # Main pages
│   │   ├── Login.tsx
│   │   ├── Home.tsx
│   │   ├── Register.tsx
│   │   └── FullCameraScan.tsx
│   ├── subpage/            # Sub pages
│   │   ├── Stockout.tsx
│   │   ├── WInstruction.tsx
│   │   ├── WOInstruction.tsx
│   │   └── ShoppingList.tsx
│   └── styles/             # Style constants
│       └── glassmorphism.ts
├── App.tsx                 # Main app component
├── package.json
└── README.md
```

## 🔧 Configuration

### API Configuration
Edit `src/api/index.ts` untuk mengatur endpoint API:

```typescript
const API_BASE_URL = 'https://your-api-server.com/api';
```

### Theme Configuration
Customize theme di `src/context/ThemeContext.tsx`:

```typescript
const lightTheme = {
  colors: {
    background: '#f8f9fa',
    text: '#212529',
    // ... other colors
  }
};
```

## 📱 Features Detail

### 1. Login & Authentication
- NPK-based authentication
- Password visibility toggle
- Remember login session
- Registration with company/plant selection
- Animated login feedback

### 2. Home Dashboard
- Welcome message dengan user name
- Menu cards dengan glassmorphism design
- Quick access ke semua fitur
- Theme toggle di header

### 3. Stock Out Management
- List view dengan search functionality
- Status badges (pending, completed, error)
- Item details dengan location info
- Bulk operations support

### 4. Work Instructions
- Priority-based work orders
- Step-by-step instructions
- Status tracking (pending, in-progress, completed)
- Modal detail view dengan actions

### 5. CIGMA Management
- Customer order tracking
- Delivery date management
- Multi-stage workflow
- Shipping status updates

### 6. Shopping List
- Add/edit/delete items
- Category-based organization
- Completion tracking
- Offline data persistence

### 7. Camera Scanner
- Full-screen camera interface
- Flash control
- Focus frame overlay
- Permission handling

## 🎯 Performance Optimizations

- **Lazy Loading**: Component lazy loading untuk performance
- **Image Optimization**: Optimized image loading
- **Memory Management**: Proper cleanup untuk prevent memory leaks
- **Efficient Rendering**: Optimized FlatList untuk large datasets
- **Caching**: Local caching untuk offline support

## 🔒 Security Features

- **Secure Storage**: Encrypted local storage
- **API Security**: Proper API authentication
- **Permission Management**: Granular permission handling
- **Input Validation**: Client-side input validation
- **Session Management**: Secure session handling

## 🧪 Testing

### Unit Testing
```bash
npm test
```

### E2E Testing
```bash
# Install Detox (optional)
npm install -g detox-cli
detox test
```

### Manual Testing Checklist
- [ ] Login/logout functionality
- [ ] Theme switching
- [ ] Navigation between screens
- [ ] Camera permissions
- [ ] Data persistence
- [ ] API integration
- [ ] Offline functionality

## 🚀 Deployment

### Android APK Build
```bash
cd android
./gradlew assembleRelease
```

### iOS Build
```bash
# Open in Xcode
open ios/WHStockoutApp.xcworkspace

# Build for release in Xcode
```

## 📝 Changelog

### Version 2.0.0 (Current)
- ✨ Complete rebuild dengan React Native 19.1.1
- 🎨 Modern glassmorphism design system
- 🌓 Dark/light mode support
- 📱 Improved camera integration
- 🔧 Better performance dan stability
- 🎵 Enhanced sound effects
- 📊 Better data management

### Version 1.0.0 (Legacy)
- Basic functionality dengan React Native 0.74.5
- Simple UI design
- Limited theme support

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Development Team**: PED - Denso Indonesia
- **Design**: Modern Glassmorphism UI/UX
- **Architecture**: React Native 19.1.1 + TypeScript

## 📞 Support

Untuk support dan pertanyaan:
- Email: support@denso-indonesia.com
- Internal: PED Development Team

---

**© 2025 PED - Denso Indonesia. All rights reserved.**

