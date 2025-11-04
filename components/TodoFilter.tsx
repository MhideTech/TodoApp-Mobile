import { useTheme } from "@/context/ThemeContext";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type FilterType = "all" | "active" | "completed";

interface TodoFilterProps {
  onFilterChange: (filter: FilterType) => void;
  currentFilter: FilterType;
}

const TodoFilter = ({ onFilterChange, currentFilter }: TodoFilterProps) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.todoFilter, { backgroundColor: colors.white }]}>
      <TouchableOpacity onPress={() => onFilterChange("all")}>
        <Text
          style={[
            styles.text,
            { color: currentFilter === "all" ? colors.primary : colors.lightTextColor },
          ]}
        >
          All
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => onFilterChange("active")}>
        <Text
          style={[
            styles.text,
            { color: currentFilter === "active" ? colors.primary : colors.lightTextColor },
          ]}
        >
          Active
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => onFilterChange("completed")}>
        <Text
          style={[
            styles.text,
            { color: currentFilter === "completed" ? colors.primary : colors.lightTextColor },
          ]}
        >
          Completed
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default TodoFilter;

const styles = StyleSheet.create({
  todoFilter: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
    paddingVertical: 20,
    borderRadius: 10,
    width: "90%",
    marginHorizontal: "auto",
    marginVertical: 15,
    elevation: 1,
  },
  text: {
    fontFamily: "JosefinSans-Semibold",
    fontSize: 16,
  },
});