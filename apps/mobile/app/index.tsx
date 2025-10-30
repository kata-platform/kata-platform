import {
  ActivityIndicator,
  Alert,
  ScrollView,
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
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <CreateTodo />

      {isLoading && (
        <View style={{ padding: 20, alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#2563eb" />
          <Text style={{ marginTop: 8, color: '#666' }}>Loading todos...</Text>
        </View>
      )}

      {isError && (
        <View style={{ padding: 20, backgroundColor: '#fee', borderRadius: 8 }}>
          <Text style={{ color: '#dc2626', fontWeight: '600' }}>Error loading todos</Text>
          <Text style={{ color: '#dc2626', marginTop: 4 }}>
            {error?.message || 'An unexpected error occurred'}
          </Text>
        </View>
      )}

      {!isLoading && !isError && todos?.length === 0 && (
        <View style={{ padding: 20, alignItems: 'center' }}>
          <Text style={{ color: '#888', fontSize: 16 }}>No todos yet</Text>
          <Text style={{ color: '#999', marginTop: 4 }}>Create your first todo above!</Text>
        </View>
      )}

      {!isLoading &&
        !isError &&
        todos &&
        todos.length > 0 &&
        todos.map((todo) => (
          <View
            key={todo.id}
            style={{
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
            }}
          >
            <View style={{ flex: 1, paddingRight: 8 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Switch
                  value={todo.completed}
                  onValueChange={() => handleToggle(todo.id, todo.completed)}
                />
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: '600',
                    marginLeft: 8,
                    textDecorationLine: todo.completed ? 'line-through' : 'none',
                    color: todo.completed ? '#888' : '#111',
                  }}
                >
                  {todo.name}
                </Text>
              </View>

              <Text style={{ color: '#444', marginTop: 4 }}>{todo.description}</Text>

              <View style={{ flexDirection: 'row', marginTop: 6 }}>
                {todo.dueDate && (
                  <Text style={{ fontSize: 12, color: '#666', marginRight: 8 }}>
                    Due: {new Date(todo.dueDate).toLocaleDateString()}
                  </Text>
                )}
                {todo.priority && (
                  <Text style={{ fontSize: 12, color: '#666' }}>
                    Priority: {todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)}
                  </Text>
                )}
              </View>
            </View>

            <TouchableOpacity onPress={() => handleDelete(todo.id)}>
              <Text style={{ color: '#dc2626', fontSize: 14 }}>Delete</Text>
            </TouchableOpacity>
          </View>
        ))}
    </ScrollView>
  );
}
