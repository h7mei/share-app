# ShareApp 📸

A React Native playground and reference implementation for sharing images across Android and iOS platforms.

## The Story

Recently, I encountered a common challenge in React Native development: **sharing images on Android**. While iOS handled image sharing smoothly, Android required a different approach involving file providers, content URIs, and proper file handling. This project serves as a working solution and reference implementation for anyone facing similar challenges.

This playground demonstrates a robust, cross-platform image sharing implementation that handles the platform-specific nuances gracefully. Feel free to explore, learn, and adapt it for your own projects! 🚀

## What is This?

**ShareApp** is a simple React Native application that demonstrates how to:

- ✅ Share images from local assets on both Android and iOS
- ✅ Handle platform-specific file sharing requirements
- ✅ Properly manage file paths and content URIs
- ✅ Use `react-native-share` and `react-native-blob-util` effectively

The app showcases a clean implementation that works seamlessly across both platforms, with special attention to Android's FileProvider requirements.

## Key Features

- **Cross-platform compatibility**: Works on both Android and iOS
- **Proper file handling**: Uses `react-native-blob-util` for reliable file operations
- **Clean implementation**: Well-structured code that's easy to understand and adapt
- **Error handling**: Graceful error handling with user-friendly messages

## Tech Stack

- **React Native** 0.82.1
- **react-native-share** - For sharing functionality
- **react-native-blob-util** - For file operations and base64 handling
- **react-native-safe-area-context** - For safe area handling
- **TypeScript** - For type safety

---

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Try it out!

Once the app is running, tap the "Share Image" button to test the image sharing functionality. The app will demonstrate how images are properly shared on both platforms.

---

## How It Works

The implementation handles platform differences:

- **Android**: Uses FileProvider-compatible file paths in the cache directory, converting them to content URIs automatically
- **iOS**: Uses base64 data URIs directly for sharing

Both approaches ensure reliable image sharing while respecting each platform's security and file access requirements.

---

## Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

## Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.

---

**Happy Sharing!** 🎉
