import { createHomeStyles } from "@/assets/styles/home.styles";
import useTheme from "@/hooks/useTheme";
import { Alert, FlatList, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from 'expo-linear-gradient';
import Header from "@/components/Header";
import TodoInput from "@/components/TodoInput";
import { useCallback, useEffect, useState } from "react";
import { deleteTodo, getTodos, toggleTodo, updateTodo } from "@/utils/todos";
import { Ionicons } from "@expo/vector-icons";
import EmptyState from "@/components/EmptyState";
import { useFocusEffect } from "expo-router";
import { useTodos } from "@/contexts/TodoContext";

export default function Index() {
  const { colors } = useTheme();
  const { todos, refreshTodos } = useTodos(); // Get from context

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  const homeStyles = createHomeStyles(colors);

  // Fetch todos every time the tab comes into focus
  useFocusEffect(
    useCallback(() => {
      refreshTodos();
    }, [])
  );

  const handleToggleTodo = async (id: number) => {
    try {
      await toggleTodo(id);
      // Refetch todos to update the UI
      await refreshTodos();
    } catch (error) {
      console.log('Error toggling todo:', error);
      Alert.alert('Error', 'Failed to toggle Todo');
    }
  }

  const handleDeleteTodo = async (id: number) => {
    Alert.alert("Delete Todo", "Are you sure you want to delete this todo?", [
      {text: "Cancel", style: "cancel" },
      {text: "Delete", style: "destructive", onPress: async () => {
          await deleteTodo(id);
          await refreshTodos();
        }
      },
    ])
  }

  const handleTodoAdded = async () => {
    await refreshTodos();
  }

  const handleEditTodo = (item: any) => {
    setEditText(item.task);
    setEditingId(item.id);
  }

  const handleSaveEdit = async () => {
    try {
      await updateTodo(editingId!, editText.trim());
      setEditText("");
      setEditingId(null);
      // Refetch todos to update the UI
      await refreshTodos();
    } catch (error) {
      console.log('Error updating todo:', error);
      Alert.alert('Error', 'Failed to update Todo');
    }
  }

  const handleCancelEdit = () => {
    setEditText("");
    setEditingId(null);
  }

  const renderTodoItem = ({ item }: any) => {
    const isEditing = editingId === item.id;
    return (
      <View style={homeStyles.todoItemWrapper}>
        <LinearGradient colors={colors.gradients.surface}
          style={homeStyles.todoItem}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <TouchableOpacity
            style={homeStyles.checkbox}
            activeOpacity={0.7}
            onPress={() => handleToggleTodo(item.id)}
          >
            <LinearGradient
              colors={item.isCompleted ? colors.gradients.success : colors.gradients.muted}
              style={[
                homeStyles.checkboxInner,
                { borderColor: item.isCompleted ? "transparent" : colors.border },
              ]}
            >
              {item.isCompleted && <Ionicons name="checkmark" size={16} color="#fff" />}
            </LinearGradient>
          </TouchableOpacity>
          
          {isEditing ? (
            <View style={homeStyles.editContainer}>
              <TextInput
                style={homeStyles.editInput}
                value={editText}
                onChangeText={setEditText}
                autoFocus
                multiline
                placeholder="Edit your todo..."
                placeholderTextColor={colors.textMuted}
              />
              <View style={homeStyles.editButtons}>
                <TouchableOpacity onPress={handleSaveEdit} activeOpacity={0.8}>
                  <LinearGradient colors={colors.gradients.success} style={homeStyles.editButton}>
                    <Ionicons name="checkmark" size={16} color="#fff" />
                    <Text style={homeStyles.editButtonText}>Save</Text>
                  </LinearGradient>
                </TouchableOpacity>

                <TouchableOpacity onPress={handleCancelEdit} activeOpacity={0.8}>
                  <LinearGradient colors={colors.gradients.muted} style={homeStyles.editButton}>
                    <Ionicons name="close" size={16} color="#fff" />
                    <Text style={homeStyles.editButtonText}>Cancel</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View style={homeStyles.todoTextContainer}>
            <Text
              style={[
                homeStyles.todoText,
                item.isCompleted && {
                  textDecorationLine: "line-through",
                  color: colors.textMuted,
                  opacity: 0.6,
                },
              ]}
            >
              {item.task}
            </Text>

            <View style={homeStyles.todoActions}>
              <TouchableOpacity onPress={() => handleEditTodo(item)} activeOpacity={0.8}>
                <LinearGradient colors={colors.gradients.warning} style={homeStyles.actionButton}>
                  <Ionicons name="pencil" size={14} color="#fff" />
                </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleDeleteTodo(item.id)} activeOpacity={0.8}>
                <LinearGradient colors={colors.gradients.danger} style={homeStyles.actionButton}>
                  <Ionicons name="trash" size={14} color="#fff" />
                </LinearGradient>
              </TouchableOpacity>
            </View>

          </View>
          )}
        </LinearGradient>

      </View>
    )
  }

  return (
    <LinearGradient colors={colors.gradients.background} style={homeStyles.container}>
      <StatusBar barStyle={colors.statusBarStyle} />
      <SafeAreaView style={homeStyles.safeArea}>

        <Header todos={todos}/>
        <TodoInput onTodoAdded={handleTodoAdded}/>
        <FlatList
          data={todos}
          renderItem={renderTodoItem}
          keyExtractor={(item) => item.id.toLocaleString()}
          style={homeStyles.todoList}
          contentContainerStyle={homeStyles.todoListContent}
          ListEmptyComponent={<EmptyState />}
        />

      </SafeAreaView>
    </LinearGradient>
  );
}