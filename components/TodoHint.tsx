import { useTheme } from "@/context/ThemeContext";
import { StyleSheet, Text, View } from "react-native";

const TodoHint = () => {
  const { colors } = useTheme();

  return (
    <View>
      <Text style={[styles.text, { color: colors.textColor }]}>
        Drag and drop to reorder list
      </Text>
    </View>
  );
};

export default TodoHint;

const styles = StyleSheet.create({
  text: {
    fontFamily: "JosefinSans-Regular",
    textAlign: "center",
    marginVertical: 20,
    fontSize: 16,
  },
});