# Tripare - SpaceX Launch Tracker

A React Native application that displays SpaceX launches and provides detailed information including launchpad locations with interactive maps and distance calculations.

## Features

- 📱 **Launch List**: Browse all SpaceX launches with search functionality
- 🗺️ **Interactive Maps**: View launchpad locations using Google Maps integration
- 📍 **Location Services**: Calculate distance from your current location to launchpads
- 🔍 **Search**: Filter launches by mission name
- 📊 **Launch Details**: Comprehensive information about each launch including status and dates

## Map Implementation and Libraries Used

### Core Mapping Libraries

- **react-native-maps** (v1.26.0): Primary mapping library for React Native
- **react-native-webview** (v13.15.0): Used to embed Google Maps as WebView for enhanced functionality
- **expo-location** (v19.0.7): Location services and permission handling

### Map Features

- **Google Maps Integration**: Uses Google Maps WebView for interactive map display
- **Launchpad Visualization**: Shows exact coordinates of SpaceX launchpads
- **Distance Calculation**: Haversine formula implementation for accurate distance calculations
- **Navigation Integration**: Direct integration with Google Maps for turn-by-turn directions

### Map Implementation Details

```typescript
// Google Maps WebView implementation
<WebView
    style={styles.map}
    source={{
        uri: `https://www.google.com/maps?q=${launchpad.latitude},${launchpad.longitude}&z=12&output=embed`,
    }}
    javaScriptEnabled={true}
    domStorageEnabled={true}
    scrollEnabled={false}
/>
```

## Permission Flows and Handling

### Location Permission Flow

The app implements a comprehensive location permission system:

1. **Permission Request**: Uses `expo-location` to request foreground location permissions
2. **Permission Status Check**: Validates permission status before accessing location
3. **User Feedback**: Provides clear alerts when permissions are denied
4. **Graceful Degradation**: App continues to function even without location access

### Permission Implementation

```typescript
const requestLocationPermission = async () => {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') {
    Alert.alert('Permission Denied', 'Location permission is required to show your position.');
    return;
  }
  const location = await Location.getCurrentPositionAsync({});
  setUserLocation(location);
};
```

### Permission States Handled

- ✅ **Granted**: Full functionality with distance calculations
- ❌ **Denied**: App continues with map display but without user location
- 🔄 **Requesting**: Loading states during permission requests

## App Screenshots

### Launch List Screen

- Displays all SpaceX launches in a scrollable list
- Search functionality to filter by mission name
- Launch status indicators (Success, Failed, Upcoming)
- Mission patch images
- Pull-to-refresh functionality

### Launch Details Screen

- **Launch Information**: Mission name, date, and launchpad details
- **Interactive Map**: Google Maps WebView showing launchpad location
- **Distance Display**: Shows distance from user's current location
- **Navigation Button**: Direct integration with Google Maps for directions
- **Location Services**: Real-time location-based distance calculations

## Technical Architecture

### Navigation

- **React Navigation v7**: Native stack navigator for screen transitions
- **TypeScript**: Full type safety with defined route parameters
- **Screen Structure**: LaunchList → LaunchDetails navigation flow

### API Integration

- **SpaceX API v5**: Fetches launch data from SpaceX REST API
- **SpaceX API v4**: Retrieves launchpad information
- **Error Handling**: Comprehensive error states and user feedback
- **Data Caching**: Efficient data management with React state

### State Management

- **React Hooks**: useState and useEffect for component state
- **Loading States**: Activity indicators for better UX
- **Error Boundaries**: Graceful error handling throughout the app

## Installation and Setup

### Prerequisites

- Node.js (v16 or higher)
- Expo CLI
- iOS Simulator or Android Emulator (for development)

### Installation Steps

```bash
# Clone the repository
git clone <repository-url>
cd Tripare

# Install dependencies
npm install

# Start the development server
npm start

# Run on specific platforms
npm run ios     # iOS Simulator
npm run android # Android Emulator
npm run web     # Web browser
```

### Environment Setup

- No additional environment variables required
- Uses public SpaceX API endpoints
- Location services work on physical devices and simulators

## Dependencies

### Core Dependencies

- **React Native**: 0.81.4
- **Expo**: ~54.0.10
- **React Navigation**: v7.1.17
- **TypeScript**: ~5.9.2

### Key Libraries

- **axios**: HTTP client for API requests
- **react-native-maps**: Map integration
- **expo-location**: Location services
- **react-native-webview**: WebView component for maps

### Development Tools

- **ESLint**: Code linting and formatting
- **Prettier**: Code formatting
- **TypeScript**: Type checking and development experience

## API Endpoints Used

- `https://api.spacexdata.com/v5/launches` - All launches
- `https://api.spacexdata.com/v5/launches/{id}` - Specific launch details
- `https://api.spacexdata.com/v4/launchpads/{id}` - Launchpad information

## Performance Optimizations

- **FlatList**: Efficient rendering of large launch lists
- **React.memo**: Component memoization for LaunchRow
- **Image Optimization**: Fallback images for missing patches
- **Lazy Loading**: Initial render optimization with `initialNumToRender`

## Future Enhancements

- [ ] Offline data caching
- [ ] Push notifications for upcoming launches
- [ ] Launch calendar integration
- [ ] Social sharing features
- [ ] Advanced filtering options
- [ ] Dark mode support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
