/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
  Text,
  TouchableOpacity,
  Image,
  Alert,
  Platform,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import Share from 'react-native-share';
import ReactNativeBlobUtil from 'react-native-blob-util';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}


function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  const shareImage = async () => {
    try {
      // Resolve the asset source to get the proper URI
      const imageSource = require('./static/pngwing.com.png');
      const resolvedImage = Image.resolveAssetSource(imageSource);

      let tempFilePath: string | null = null;

      // Use react-native-blob-util to fetch the image
      const response = await ReactNativeBlobUtil.config({
        fileCache: true,
      }).fetch('GET', resolvedImage.uri);

      // Get the file path
      const imagePath = response.path();

      // Read the file as base64
      const base64Data = await response.readFile('base64');

      if (Platform.OS === 'android') {
        // Android: Save base64 to a file in internal cache directory (FileProvider can access this)
        const cacheDir = ReactNativeBlobUtil.fs.dirs.CacheDir;
        tempFilePath = `${cacheDir}/share_image_${Date.now()}.png`;
        
        // Write base64 data to file
        await ReactNativeBlobUtil.fs.writeFile(tempFilePath, base64Data, 'base64');
        
        // Share using file path - react-native-share will convert it to content URI via FileProvider
        await Share.open({
          title: 'Share Image',
          message: 'Check out this image!',
          url: `file://${tempFilePath}`,
          type: 'image/png',
        });
      } else {
        // iOS: Use base64 data URI directly
        const base64data = `data:image/png;base64,${base64Data}`;
        await Share.open({
          title: 'Share Image',
          message: 'Check out this image!',
          url: base64data,
          type: 'image/png',
        });
      }

      // Clean up: remove temporary files
      try {
        await ReactNativeBlobUtil.fs.unlink(imagePath);
        if (tempFilePath) {
          await ReactNativeBlobUtil.fs.unlink(tempFilePath);
        }
      } catch (unlinkError) {
        // Ignore cleanup errors
        console.log('Cleanup error:', unlinkError);
      }
    } catch (error: any) {
      // User cancelled sharing is not an error
      if (error.message !== 'User did not share') {
        Alert.alert('Error', `Failed to share image: ${error.message}`);
      }
    }
  };

  return (
    <View style={[styles.container, { paddingTop: safeAreaInsets.top }]}>
      <View style={styles.content}>
        <Text style={styles.title}>Share Image Demo</Text>
        <Text style={styles.subtitle}>
          Tap the button below to share the image from the static folder
        </Text>

        <Image
          source={require('./static/pngwing.com.png')}
          style={styles.image}
          resizeMode="contain"
        />

        <TouchableOpacity style={styles.shareButton} onPress={shareImage}>
          <Text style={styles.shareButtonText}>Share Image</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    color: '#666',
    paddingHorizontal: 20,
  },
  image: {
    width: 300,
    height: 300,
    marginBottom: 30,
    borderRadius: 10,
    backgroundColor: '#fff',
  },
  shareButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  shareButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default App;
