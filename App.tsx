import { StatusBar } from "expo-status-bar";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import TaskListScreen from "./src/screens/TaskListScreen";
import { Provider as PaperProvider } from "react-native-paper";

export default function App() {
  return (
    <PaperProvider>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Chapter One</Text>
          <Text style={styles.headerSubtitle}>
            task manager app made by Ahmad Alaa
          </Text>
        </View>
        <View style={styles.content}>
          <TaskListScreen />
        </View>
        <StatusBar style="auto" />
      </SafeAreaView>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#ddd",
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#222",
    textAlign: "center",
    paddingTop: 30,
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#222",
    textAlign: "center",
    paddingTop: 10,
  },
  content: {
    flex: 1,
  },
});
