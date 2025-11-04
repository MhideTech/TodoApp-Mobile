import { useTheme } from "@/context/ThemeContext";
import { useMutation, useQuery } from "convex/react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { api } from "@/convex/_generated/api";

const TodoStats = () => {
  const { colors } = useTheme();
  const todos = useQuery(api.todo.getTodos);
  const clearCompleted = useMutation(api.todo.clearCompleted);

  if (todos === undefined) {
    return (
      <View style={styles.todoStats}>
        <Text style={[styles.text, { color: colors.lightTextColor }]}>
          Loading...
        </Text>
      </View>
    );
  }

  const activeCount = todos.filter((t) => !t.completed).length;

  const handleClear = async () => {
    try {
      await clearCompleted();
    } catch (error) {
      console.error("Clear failed:", error);
    }
  };

  return (
    <View style={styles.todoStats}>
      <Text style={[styles.text, { color: colors.lightTextColor }]}>
        {activeCount} {activeCount === 1 ? "Item" : "Items"} left
      </Text>
      <TouchableOpacity onPress={handleClear}>
        <Text style={[styles.text, { color: colors.lightTextColor }]}>
          Clear Completed
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default TodoStats;

const styles = StyleSheet.create({
  todoStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    height: 50,
    marginTop: 6,
  },
  text: {
    fontFamily: "JosefinSans-Light",
    fontSize: 14,
  },
});