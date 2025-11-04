import { useTheme } from "@/context/ThemeContext";
import { api } from "@/convex/_generated/api";
import { Ionicons } from "@expo/vector-icons";
import { useMutation } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  Alert,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface Todo {
  _id: string;
  text: string;
  completed: boolean;
  order: number;
}

interface TodoItemProps {
  todo: Todo;
  onLongPress?: () => void;
}

const TodoItem = ({ todo, onLongPress }: TodoItemProps) => {
  const { colors } = useTheme();
  const toggleTodo = useMutation(api.todo.toggleTodo);
  const deleteTodo = useMutation(api.todo.deleteTodo);
  const updateTodo = useMutation(api.todo.updateTodo);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleToggle = async () => {
    await toggleTodo({ id: todo._id as any, completed: !todo.completed });
  };

  const handleDelete = async () => {
    Alert.alert("Delete Todo", "Are you sure you want to delete this todo?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await deleteTodo({ id: todo._id as any });
        },
      },
    ]);
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditText(todo.text);
  };

  const saveEdit = async () => {
    const trimmedText = editText.trim();
    if (!trimmedText) {
      Alert.alert("Error", "Todo text cannot be empty");
      return;
    }

    if (trimmedText !== todo.text) {
      await updateTodo({ id: todo._id as any, text: trimmedText });
    }
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  return (
    <>
      <TouchableOpacity
        onLongPress={onLongPress}
        onPress={handleEdit}
        delayLongPress={300}
        accessible={true}
        accessibilityLabel={
          todo.completed ? `Completed: ${todo.text}` : `Todo: ${todo.text}`
        }
        accessibilityHint="Double tap to edit. Long press to drag and reorder."
        accessibilityRole="button"
      >
        <View
          style={[
            styles.todoItemCont,
            { borderBottomColor: colors.lightTextColor },
          ]}
        >
          <TouchableOpacity
            onPress={handleToggle}
            style={styles.checkboxContainer}
            accessible={true}
            accessibilityLabel={
              todo.completed ? "Mark as incomplete" : "Mark as complete"
            }
            accessibilityRole="checkbox"
            accessibilityState={{ checked: todo.completed }}
          >
            <View
              style={[styles.checkbox, { borderColor: colors.lightTextColor }]}
            >
              {todo.completed ? (
                <LinearGradient
                  colors={[colors.primary, colors.tertiary]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.gradientCheckbox}
                >
                  <Ionicons name="checkmark" size={16} color="#fff" />
                </LinearGradient>
              ) : null}
            </View>
          </TouchableOpacity>

          <View style={styles.textContainer}>
            <Text
              style={[
                styles.text,
                { color: colors.textColor },
                todo.completed && {
                  textDecorationLine: "line-through",
                  color: colors.lightTextColor,
                },
              ]}
              numberOfLines={2}
            >
              {todo.text}
            </Text>
          </View>

          <TouchableOpacity
            onPress={handleDelete}
            style={styles.deleteButton}
            accessible={true}
            accessibilityLabel="Delete todo"
            accessibilityRole="button"
          >
            <Ionicons name="close" size={24} color={colors.lightTextColor} />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>

      {/* Edit Modal */}
      <Modal
        visible={isEditing}
        transparent={true}
        animationType="slide"
        onRequestClose={cancelEdit}
      >
        <View style={styles.modalOverlay}>
          <View
            style={[styles.modalContent, { backgroundColor: colors.white }]}
          >
            <Text style={[styles.modalTitle, { color: colors.textColor }]}>
              Edit Todo
            </Text>

            <TextInput
              style={[
                styles.textInput,
                {
                  color: colors.textColor,
                  borderColor: colors.lightTextColor,
                  backgroundColor: colors.background,
                },
              ]}
              value={editText}
              onChangeText={setEditText}
              placeholder="Enter todo text..."
              placeholderTextColor={colors.lightTextColor}
              autoFocus={true}
              multiline={true}
              onSubmitEditing={saveEdit}
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[
                  styles.button,
                  { backgroundColor: colors.lightTextColor },
                ]}
                onPress={cancelEdit}
              >
                <Text style={[styles.buttonText, { color: colors.white }]}>
                  Cancel
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, { backgroundColor: colors.primary }]}
                onPress={saveEdit}
              >
                <Text style={[styles.buttonText, { color: colors.white }]}>
                  Save
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

export default TodoItem;

const styles = StyleSheet.create({
  todoItemCont: {
    paddingHorizontal: 15,
    paddingVertical: 20,
    borderBottomWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  checkboxContainer: {
    marginRight: 15,
  },
  checkbox: {
    width: 25,
    height: 25,
    borderWidth: 1,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  gradientCheckbox: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  textContainer: {
    flex: 1,
    marginRight: 15,
  },
  text: {
    fontFamily: "JosefinSans-Regular",
    fontSize: 16,
    lineHeight: 22,
  },
  deleteButton: {
    padding: 5,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContent: {
    width: "100%",
    borderRadius: 10,
    padding: 20,
    elevation: 5,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
    fontFamily: "JosefinSans-Bold",
  },
  textInput: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
    minHeight: 100,
    textAlignVertical: "top",
    fontFamily: "JosefinSans-Regular",
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  button: {
    flex: 1,
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    fontWeight: "600",
    fontSize: 16,
    fontFamily: "JosefinSans-SemiBold",
  },
});