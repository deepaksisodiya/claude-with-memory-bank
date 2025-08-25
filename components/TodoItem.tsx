import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { ThemedText } from './ThemedText';
import { ThemedView } from './ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';
import { Todo } from '@/types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  const iconColor = useThemeColor({}, 'icon');

  return (
    <ThemedView style={[styles.container, { borderBottomColor: iconColor + '20' }]}>
      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={() => onToggle(todo.id)}
      >
        <MaterialIcons
          name={todo.completed ? 'check-box' : 'check-box-outline-blank'}
          size={24}
          color={todo.completed ? '#4CAF50' : iconColor}
        />
      </TouchableOpacity>
      
      <View style={styles.textContainer}>
        <ThemedText
          style={[
            styles.todoText,
            todo.completed && styles.completedText,
          ]}
        >
          {todo.text}
        </ThemedText>
      </View>
      
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onDelete(todo.id)}
      >
        <MaterialIcons name="delete" size={20} color="#FF6B6B" />
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    minHeight: 60,
  },
  checkboxContainer: {
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
    marginRight: 12,
  },
  todoText: {
    fontSize: 16,
    lineHeight: 22,
  },
  completedText: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
  deleteButton: {
    padding: 8,
  },
});