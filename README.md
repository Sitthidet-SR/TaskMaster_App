# 📋 TaskMaster

A beautiful, feature-rich To-Do List application built with **React Native** and **Expo**. TaskMaster helps you stay organized with categories, priorities, due dates, notifications, and multi-language support.

![React Native](https://img.shields.io/badge/React%20Native-0.81.5-blue?logo=react)
![Expo](https://img.shields.io/badge/Expo-54-black?logo=expo)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?logo=typescript)
![License](https://img.shields.io/badge/License-Private-red)

---

## ✨ Features

### 📝 Task Management
- **Create, Edit, Delete** tasks with ease
- **Mark tasks complete/incomplete** with satisfying sound effects
- **Search & Filter** - Find tasks quickly with real-time search
- Filter by: All, Active, or Completed tasks

### 🏷️ Categories
Organize your tasks with colorful categories:
| Category | Color | Emoji |
|----------|-------|-------|
| Personal | 💜 Purple | 👤 |
| Work | 💙 Blue | 💼 |
| Home | 💚 Green | 🏠 |
| Shopping | 🧡 Amber | 🛒 |
| Health | ❤️ Red | ❤️ |
| Study | 💠 Cyan | 📚 |

### ⚡ Priority Levels
- 🔴 **High** - Urgent tasks
- 🟡 **Medium** - Important tasks
- 🟢 **Low** - Can wait

### 📅 Due Dates & Notifications
- Set due dates for tasks using the native date picker
- Receive **push notifications** when tasks are due
- Never miss a deadline again!

### 🌍 Multi-Language Support
- 🇹🇭 **Thai** (Default)
- 🇬🇧 **English**

Switch languages seamlessly from the header.

### 📊 Statistics
View detailed statistics about your productivity:
- Total tasks count
- Completed vs Active breakdown
- Category distribution

### 🔊 Sound Effects
- ✅ Task completion sound
- ➕ Add task sound
- 🗑️ Delete task sound

### 💾 Persistent Storage
All your tasks are automatically saved using AsyncStorage - your data persists even when you close the app.

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [Expo Go](https://expo.dev/client) app on your phone (for testing)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd AdvancedToDoList
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on your device**
   - Scan the QR code with Expo Go (Android)
   - Scan QR code with Camera app (iOS)

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Start Expo development server |
| `npm run android` | Run on Android device/emulator |
| `npm run ios` | Run on iOS simulator |
| `npm run web` | Run in web browser |

---

## 📁 Project Structure

```
AdvancedToDoList/
├── App.tsx                 # Main application entry point
├── index.ts                # Expo entry file
├── types.ts                # TypeScript type definitions
├── app.json                # Expo configuration
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
│
├── components/             # React Native components
│   ├── Header.tsx          # App header with stats & language toggle
│   ├── TaskInput.tsx       # Task creation form
│   ├── TaskList.tsx        # Task list container
│   ├── TaskItem.tsx        # Individual task component
│   ├── FilterBar.tsx       # Search and filter controls
│   ├── CategoryPicker.tsx  # Category selection modal
│   ├── DatePicker.tsx      # Due date picker
│   ├── Statistics.tsx      # Statistics modal
│   ├── EmptyState.tsx      # Empty list placeholder
│   └── DraggableTaskList.tsx # Drag-to-reorder tasks
│
├── contexts/               # React Contexts
│   └── LanguageContext.tsx # Multi-language support
│
├── constants/              # App constants
│   ├── categories.ts       # Categories & priorities
│   └── translations.ts     # Language translations
│
├── utils/                  # Utility functions
│   ├── storage.ts          # AsyncStorage helpers
│   ├── notifications.ts    # Push notification handlers
│   └── sounds.ts           # Sound effect utilities
│
└── assets/                 # Images, icons, splash screens
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React Native** | Cross-platform mobile framework |
| **Expo** | Development platform & tools |
| **TypeScript** | Type-safe JavaScript |
| **AsyncStorage** | Local data persistence |
| **Expo Notifications** | Push notifications |
| **Expo AV** | Sound effects |
| **React Native Gesture Handler** | Touch gestures |
| **React Native Reanimated** | Smooth animations |
| **react-native-draggable-flatlist** | Drag-to-reorder |
| **DateTimePicker** | Native date/time selection |

---

## 📱 Building for Production

### Using EAS Build

1. **Install EAS CLI** (if not already)
   ```bash
   npm install -g eas-cli
   ```

2. **Login to Expo**
   ```bash
   eas login
   ```

3. **Build for Android**
   ```bash
   eas build --platform android
   ```

4. **Build for iOS**
   ```bash
   eas build --platform ios
   ```

---

## 🎨 Color Palette

| Element | Color | Hex |
|---------|-------|-----|
| Primary | Indigo | `#4F46E5` |
| Background | Light Gray | `#F9FAFB` |
| Text Primary | Dark Gray | `#111827` |
| Success | Green | `#10B981` |
| Warning | Amber | `#F59E0B` |
| Danger | Red | `#EF4444` |

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is **private** and not licensed for public distribution.

---

## 👨‍💻 Author

Built with ❤️ using React Native and Expo.

---

**Happy Tasking! 🚀**
