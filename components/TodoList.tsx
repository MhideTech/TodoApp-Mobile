import { useTheme } from "@/context/ThemeContext";
import { useMutation, useQuery } from "convex/react";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
} from "react-native";
import DraggableFlatList from "react-native-draggable-flatlist";
import { api } from "../convex/_generated/api";
import TodoItem from "./TodoItem";
import TodoStats from "./TodoStats";

type FilterType = "all" | "active" | "completed";

interface TodoListProps {
  filter: FilterType;
}

interface Todo {
  _id: string;
  text: string;
  completed: boolean;
  order: number;
}

const TodoList = ({ filter }: TodoListProps) => {
  const { colors } = useTheme();
  const todos = useQuery(api.todo.getTodos);
  const reorderTodos = useMutation(api.todo.reorderTodos);
  const [data, setData] = useState<Todo[]>([]);

  useEffect(() => {
    if (todos) {
      const filtered = todos.filter((t) => {
        if (filter === "active") return !t.completed;
        if (filter === "completed") return t.completed;
        return true;
      });
      setData(filtered);
    }
  }, [todos, filter]);

  const handleDragEnd = async ({ data }: { data: Todo[] }) => {
    setData(data);
    const order = data.map((t) => t._id as any);
    await reorderTodos({ order });
  };

  if (todos === undefined) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.blue} />
        <Text style={{ marginTop: 10 }}>Loading...</Text>
      </View>
    );
  }

  if (data.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={{ color: colors.textColor, fontSize: 16 }}>
          No {filter} todos.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.todoCont}>
      <View style={[styles.todoChild, { backgroundColor: colors.white }]}>
        <DraggableFlatList
          data={data}
          onDragEnd={handleDragEnd}
          keyExtractor={(item) => item._id}
          renderItem={({ item, drag }) => (
            <TodoItem todo={item} onLongPress={drag} />
          )}
          style={styles.scrollView}
        />
        <TodoStats />
      </View>
    </View>
  );
};

export default TodoList;

const styles = StyleSheet.create({
  todoCont: { width: "100%", alignItems: "center" },
  todoChild: {
    width: "90%",
    borderRadius: 10,
    elevation: 1,
    paddingBottom: 8,
    maxHeight: 520,
    justifyContent: "space-between",
  },
  scrollView: { maxHeight: 380, marginBottom: 8 },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
});