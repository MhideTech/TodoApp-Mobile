import { useTheme } from "@/context/ThemeContext";
import { ImageBackground, StyleSheet, Text, View } from "react-native";
import ThemeToggle from "./ThemeToggle";
import TodoInput from "./TodoInput";

const AppHeader = () => {
  const { colors } = useTheme();

  return (
    <ImageBackground
      source={require("@/assets/images/Bitmap.jpg")}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <View style={styles.headerCont}>
        <View>
          <Text style={styles.headingText}>TODO</Text>
        </View>
        <View>
          <ThemeToggle />
        </View>
      </View>
      <TodoInput />
    </ImageBackground>
  );
};

export default AppHeader;

const styles = StyleSheet.create({
  backgroundImage: {
    width: "100%",
    height: 230,
  },
  headerCont: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 40,
    alignItems: "center",
  },
  headingText: {
    color: "white",
    fontSize: 25,
    fontFamily: "JosefinSans-Bold",
  },
});