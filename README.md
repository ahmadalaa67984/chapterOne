## Task Manager (React Native + Expo)

A simple task manager app built with React Native and Expo. It lets you add tasks, mark them complete, and delete them. UI is powered by `react-native-paper` and icons by `react-native-vector-icons`.

### Getting Started

1. Install dependencies

```bash
npm install
```

2. Start the Expo development server

```bash
npx expo start
```

3. Run the app

- Press `a` to launch Android emulator, `i` for iOS simulator (macOS), or scan the QR with Expo Go on your device.

### Features

- Add new tasks using an input and add button
- Mark tasks complete/incomplete (✔️)
- Delete tasks (🗑️)
- Completed tasks display with gray, strike-through text

### Tech and Libraries

- `react-native-paper`: UI components (Button, TextInput, Card, IconButton), theming, and material design
- `react-native-vector-icons`: Icon set used by Paper components (e.g., check, trash)
- `expo`: Development tooling, bundler, and easy device/simulator runs
- `typescript`: Strict typing across the codebase

### Project Structure

```
project-root/
  App.tsx
  src/
    components/
    screens/
      TaskListScreen.tsx
    styles/
    assets/
    types/
```

### Screenshots (placeholders)

Add screenshots to `assets/screenshots/` and update the paths below.

```markdown
![Home](assets/screenshots/home.png)
![Add Task](assets/screenshots/add-task.png)
```

### Notes

- The app is wrapped in `PaperProvider` in `App.tsx` to enable `react-native-paper` components and theming.
- No native linking is required when running via Expo; icons work out of the box.
