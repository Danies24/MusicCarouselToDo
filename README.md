# 🎶✅ Pluto Money RN Assignment – Dan

## 👋 Welcome

This repo contains **three polished React Native implementations** built for the **Pluto Money RN Assignment**:

1.Task 1 **Music Carousel** 🎵 – a 3D horizontal album carousel with media controls.  
2.Task 2 **Animated To-Do List** ✅ – a modern task list with playful animations.  
3.Own **Toggle Layout** 🔀 – a glass-style toggle switch that lets you switch between **Music (Chill)** and **Work (Tasks)** modes.

All features are built with **Expo + React Native Reanimated**, designed for **smooth, artistic, and engaging UX**.

---

## 🚀 Features

### 🎵 Music Carousel

- Horizontal **3D album carousel** (center focus, scaled up).
- **Side items**: rotated, faded, scaled down.
- **Dynamic blurred background** based on current album.
- **Media controls**: ⏮️ Previous | ▶️ Play/Pause | ⏭️ Next | 🔁 Loop toggle.
- Animated **music description text** below controls.

---

### ✅ Animated To-Do List

- Task card with **interactive checkbox**.
- On tap:
  - Checkbox fills with **animated tick mark**.
  - Task text gets **animated strikethrough**.
  - Card does a subtle **bounce animation**.
  - 🎉 **Confetti burst animation** from checkbox.
- Smooth (~0.6s) animations at **60 FPS**.
- Accent colors per task for visual variety.

---

### 🔀 Toggle Layout

- **Glassmorphism toggle row** at top.
- Built using **Expo BlurView** for frosted-glass effect.
- Two toggle states:
  - 🎵 **Chill → Music Carousel**
  - 📘 **Work → To-Do List**
- Smooth active state highlighting + transitions.
- Provides a **unified entry screen**.

---

## 🛠️ Tech Stack

- [Expo](https://expo.dev/)
- [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- [react-native-reanimated-carousel](https://github.com/dohooo/react-native-reanimated-carousel)
- [Expo Blur](https://docs.expo.dev/versions/latest/sdk/blur-view/)
- [Expo Image](https://docs.expo.dev/versions/latest/sdk/image/)
- [Expo Vector Icons](https://docs.expo.dev/guides/icons/)
- TypeScript

---

## 📂 Project Structure

/app
/tabs
\_layout.tsx # Tab navigator layout
MusicCarousel.tsx # Music carousel screen
ToDoList.tsx # To-do list screen
\_layout.tsx # Main layout

/components
/musicCarousel
AnimatedCarouselItem.tsx # Animated album card
/toDoList
ModernTaskItem.tsx # Interactive task item

/constants
Colors.ts # Centralized colors
MusicCarouselItems.ts # Album data
ToDoLists.ts # Task list data

/styles
/musicCarousel
index.tsx # Music carousel styles
/toDoList
index.tsx # To-do list styles

/assets # Images etc.

yaml
Copy
Edit

---

## ▶️ Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/<your-username>/pluto-money-rn-assignment.git
cd pluto-money-rn-assignment
2. Install dependencies
bash
Copy
Edit
npm install
3. Run the app
bash
Copy
Edit
npm start
Press i → open in iOS Simulator

Press a → open in Android Emulator

Or scan the QR with Expo Go
```
