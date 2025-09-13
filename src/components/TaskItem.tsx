import React from "react";
import { View, StyleSheet, Text } from "react-native";
import { Card, IconButton } from "react-native-paper";
import { Task } from "../types/task";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

/**
 * TaskItem displays a single task as a card with actions.
 */
export default function TaskItem({
  task,
  onToggle,
  onDelete,
}: TaskItemProps): React.ReactElement {
  return (
    <Card style={styles.card} mode="elevated">
      <Card.Content>
        <View style={styles.row}>
          <Text style={[styles.text, task.completed && styles.textCompleted]}>
            {task.text}
          </Text>
          <View style={styles.actions}>
            <IconButton
              icon="check"
              iconColor={task.completed ? "#2ecc71" : "#4a90e2"}
              size={22}
              onPress={() => onToggle(task.id)}
              accessibilityLabel={
                task.completed ? "✔️ Mark as incomplete" : "✔️ Mark as complete"
              }
            />
            <IconButton
              icon="trash-can"
              iconColor="#e74c3c"
              size={22}
              onPress={() => onDelete(task.id)}
              accessibilityLabel="🗑️ Delete task"
            />
          </View>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginVertical: 6,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  text: {
    fontSize: 16,
    color: "#222",
    flex: 1,
    marginRight: 12,
  },
  textCompleted: {
    color: "#888",
    textDecorationLine: "line-through",
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
  },
});
