import { useTheme } from "@/context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { TouchableOpacity } from "react-native";

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <TouchableOpacity onPress={toggleTheme}>
      <Ionicons
        name={isDark ? "moon" : "sunny"}
        size={24}
        color="white"
      />
    </TouchableOpacity>
  );
};

export default ThemeToggle;