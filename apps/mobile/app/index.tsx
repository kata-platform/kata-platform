import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { trpc } from '@kata/trpc/client';

import CreateTodo from './CreateTodo';

export default function TodosScreen() {
  const { data: todos, isLoading, isError, error } = trpc.todo.getAllTodos.useQuery();
  const utils = trpc.useUtils();

  const updateMutation = trpc.todo.updateTodo.useMutation();
  const deleteMutation = trpc.todo.deleteTodo.useMutation();

  const handleToggle = (todoId: string, completed: boolean) => {
    updateMutation.mutate(
      { id: todoId, data: { completed: !completed } },
      {
        onSuccess: () => utils.todo.getAllTodos.invalidate(),
      },
    );
  };

  const handleDelete = (todoId: string) => {
    Alert.alert('Confirm Delete', 'Are you sure you want to delete this todo?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () =>
          deleteMutation.mutate(
            { id: todoId },
            {
              onSuccess: () => utils.todo.getAllTodos.invalidate(),
            },
          ),
      },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <CreateTodo />

      {isLoading && (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#2563eb" />
          <Text style={styles.loadingText}>Loading todos...</Text>
        </View>
      )}

      {isError && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>Error loading todos</Text>
          <Text style={styles.errorMessage}>
            {error?.message || 'An unexpected error occurred'}
          </Text>
        </View>
      )}

      {!isLoading && !isError && todos?.length === 0 && (
        <View style={styles.centerContainer}>
          <Text style={styles.emptyTitle}>No todos yet</Text>
          <Text style={styles.emptySubtitle}>Create your first todo above!</Text>
        </View>
      )}

      {!isLoading &&
        !isError &&
        todos &&
        todos.length > 0 &&
        todos.map((todo) => (
          <View key={todo.id} style={styles.todoItem}>
            <View style={styles.todoContent}>
              <View style={styles.todoHeader}>
                <Switch
                  value={todo.completed}
                  onValueChange={() => handleToggle(todo.id, todo.completed)}
                />
                <Text style={[styles.todoName, todo.completed && styles.todoNameCompleted]}>
                  {todo.name}
                </Text>
              </View>

              <Text style={styles.todoDescription}>{todo.description}</Text>

              <View style={styles.todoMeta}>
                {todo.dueDate && (
                  <Text style={styles.todoMetaText}>
                    Due: {new Date(todo.dueDate).toLocaleDateString()}
                  </Text>
                )}
                {todo.priority && (
                  <Text style={styles.todoMetaTextLast}>
                    Priority: {todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)}
                  </Text>
                )}
              </View>
            </View>

            <TouchableOpacity onPress={() => handleDelete(todo.id)}>
              <Text style={styles.deleteButton}>Delete</Text>
            </TouchableOpacity>
          </View>
        ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  centerContainer: {
    padding: 20,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 8,
    color: '#666',
  },
  errorContainer: {
    padding: 20,
    backgroundColor: '#fee',
    borderRadius: 8,
  },
  errorTitle: {
    color: '#dc2626',
    fontWeight: '600',
  },
  errorMessage: {
    color: '#dc2626',
    marginTop: 4,
  },
  emptyTitle: {
    color: '#888',
    fontSize: 16,
  },
  emptySubtitle: {
    color: '#999',
    marginTop: 4,
  },
  todoItem: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  todoContent: {
    flex: 1,
    paddingRight: 8,
  },
  todoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  todoName: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
    color: '#111',
    textDecorationLine: 'none',
  },
  todoNameCompleted: {
    color: '#888',
    textDecorationLine: 'line-through',
  },
  todoDescription: {
    color: '#444',
    marginTop: 4,
  },
  todoMeta: {
    flexDirection: 'row',
    marginTop: 6,
  },
  todoMetaText: {
    fontSize: 12,
    color: '#666',
    marginRight: 8,
  },
  todoMetaTextLast: {
    fontSize: 12,
    color: '#666',
  },
  deleteButton: {
    color: '#dc2626',
    fontSize: 14,
  },
});
