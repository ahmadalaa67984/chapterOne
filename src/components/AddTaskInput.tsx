import React from "react";
import { View, StyleSheet } from "react-native";
import { Button, TextInput } from "react-native-paper";

interface AddTaskInputProps {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
}

/**
 * AddTaskInput renders a controlled input and button to create tasks.
 */
export default function AddTaskInput({
  value,
  onChangeText,
  onSubmit,
}: AddTaskInputProps): React.ReactElement {
  return (
    <View style={styles.inputRow}>
      <TextInput
        mode="outlined"
        placeholder="Add a new task"
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
        returnKeyType="done"
        onSubmitEditing={onSubmit}
      />
      <Button mode="contained" onPress={onSubmit} style={styles.addButton}>
        Add
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    marginRight: 8,
    backgroundColor: "#fff",
  },
  addButton: {
    alignSelf: "stretch",
    justifyContent: "center",
  },
});
