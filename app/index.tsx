import { useTheme } from "@/context/ThemeContext";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import AppHeader from "../components/AppHeader";
import TodoFilter from "../components/TodoFilter";
import TodoHint from "../components/TodoHint";
import TodoList from "../components/TodoList";

type FilterType = "all" | "active" | "completed";

export default function HomeScreen() {
  const { colors } = useTheme();
  const [filter, setFilter] = useState<FilterType>("all");

  return (
    <View style={[{ backgroundColor: colors.background }, styles.mainApp]}>
      <AppHeader />
      <View style={styles.todoListWrap}>
        <TodoList filter={filter} />
        <TodoFilter onFilterChange={setFilter} currentFilter={filter} />
        <TodoHint />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainApp: {
    flex: 1,
    height: "100%",
    position: "relative",
  },
  todoListWrap: {
    position: "absolute",
    top: 190,
    width: "100%",
    zIndex: 10,
  },
});