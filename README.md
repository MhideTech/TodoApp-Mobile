# Todo App with Expo and Convex

This is a cross-platform (iOS, Android, and Web) Todo application built with Expo and powered by a Convex backend. It features real-time data synchronization, drag-and-drop reordering, and a clean, modern user interface.

## ✨ Features

- **Cross-Platform:** Runs on Android, iOS, and the web from a single codebase.
- **Real-time Backend:** Uses Convex for real-time database updates that sync across all clients instantly.
- **File-Based Routing:** Powered by Expo Router for intuitive navigation.
- **Drag-and-Drop:** Reorder your todo items with a smooth drag-and-drop interface, thanks to `react-native-draggable-flatlist`.
- **Styled Components:** Modern styling approach using `styled-components`.
- **EAS Build Ready:** Configured for easy builds and deployments using Expo Application Services (EAS).

## 🛠 Tech Stack

- **Framework:** React Native with Expo
- **Backend:** Convex
- **Routing:** Expo Router
- **Styling:** Styled Components
- **UI:** `react-native-draggable-flatlist`, `expo-haptics`, `expo-linear-gradient`

## 🚀 Getting Started

Follow these instructions to get the project up and running on your local machine for development and testing.

### Prerequisites

You will need the following tools installed on your machine:

- Node.js (LTS version recommended)
- npm or yarn
- An account on Convex

### 1. Clone & Install Dependencies

First, clone the repository and install the necessary packages.

```bash
git clone https://github.com/MhideTech/TodoApp-Mobile
cd TodoApp-Mobile
npm install
```

-This command will move the starter code to the app-example directory and create a blank app directory where you can start developing.

### 2. Set up Convex Backend

Log in to your Convex account and deploy the backend functions.

```bash
# Log in to your Convex account
npx convex login

# Deploy the backend schema and functions
npx convex deploy
```

### 3. Configure Environment Variables

After deploying, the Convex CLI will provide you with a deployment URL. You need to add this to your local environment.

1. Create a `.env` file in the root of the project

```bash
touch .env
```

2. Add your Convex deployment URL to the .env file:

```bash
EXPO_PUBLIC_CONVEX_URL="<your-convex-url>"
```

### 4. Run the App

Start the Expo development server

```bash
npx expo start
```

From the terminal, you can choose to:

- Press `a` to open the app in an Android emulator or a connected Android device.
- Press `i` to open the app in the iOS simulator (macOS only).
- Press `w` to open the app in your web browser.

### Building for Production

This project is configured to use EAS Build to create standalone app binaries (.apk or .aab for Android, .ipa for iOS).

#### 1. Install EAS CLI:

```bash
npm install -g expo-cli
```

#### 2. Login to your Expo account:

```bash
eas login
```

#### 3. Start a build:

```bash
# For android
eas build --platform android

# For iOS
eas build --platform ios
```
and your app is up and running...

#### Built with ❤️ by Professeur