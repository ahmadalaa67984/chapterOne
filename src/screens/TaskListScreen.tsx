import React, { useCallback, useState } from "react";
import { View, StyleSheet, FlatList } from "react-native";
import AddTaskInput from "../components/AddTaskInput";
import TaskItem from "../components/TaskItem";
import { Task } from "../types/task";

const initialTasks: Task[] = [
  { id: "1", text: "Buy groceries", completed: false },
  { id: "2", text: "Walk the dog", completed: true },
  { id: "3", text: "Read a book", completed: false },
];

export default function TaskListScreen(): React.ReactElement {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [newTaskText, setNewTaskText] = useState<string>("");

  const toggleComplete = useCallback((taskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  }, []);

  const deleteTask = useCallback((taskId: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  }, []);

  const addTask = useCallback(() => {
    const trimmed = newTaskText.trim();
    if (!trimmed) return;
    const newTask: Task = {
      id: `${Date.now()}`,
      text: trimmed,
      completed: false,
    };
    setTasks((prev) => [newTask, ...prev]);
    setNewTaskText("");
  }, [newTaskText]);

  const renderItem = useCallback(
    ({ item }: { item: Task }) => (
      <TaskItem task={item} onToggle={toggleComplete} onDelete={deleteTask} />
    ),
    [toggleComplete, deleteTask]
  );

  return (
    <View style={styles.container}>
      <AddTaskInput
        value={newTaskText}
        onChangeText={setNewTaskText}
        onSubmit={addTask}
      />
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
});
