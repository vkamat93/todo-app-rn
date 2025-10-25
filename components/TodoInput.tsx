import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native'
import React, { useState } from 'react'
import useTheme from '@/hooks/useTheme'
import { createHomeStyles } from '@/assets/styles/home.styles';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { addTodo } from '@/utils/todos';

interface TodoInputProps {
    onTodoAdded: () => void;
}

const TodoInput = ({ onTodoAdded }: TodoInputProps) => {
    const { colors } = useTheme();
    const homeStyles = createHomeStyles(colors);
    const [newTodo, setNewTodo] = useState("");

    const handleAddTodo = async () => {
        if (newTodo.trim()) {
            try {
                await addTodo(newTodo);
                setNewTodo("");
                onTodoAdded();
            } catch (error) {
                console.log('Error adding todo:', error);
                Alert.alert('Error', 'Failed to add Todo');
            }
        }
    }


    return (
        <View style={homeStyles.inputSection}>
            <View style={homeStyles.inputWrapper}>
                <TextInput
                style={homeStyles.input}
                placeholder='What needs to be done'
                value={newTodo}
                onChangeText={setNewTodo}
                onSubmitEditing={handleAddTodo}
                placeholderTextColor={colors.textMuted}
                />
                {/* If there is nothing in input field: !newTodo.trim() */}
            <TouchableOpacity onPress={handleAddTodo} activeOpacity={0.8} disabled={!newTodo.trim()}>
                <LinearGradient
                colors={newTodo.trim() ? colors.gradients.primary : colors.gradients.muted}
                style={[homeStyles.addButton, !newTodo.trim() && homeStyles.addButtonDisabled]}
                >
                    <Ionicons name='add' size={24} color="#ffffff" />
                </LinearGradient>
            </TouchableOpacity>
            </View>
        </View>
    )
}

export default TodoInput