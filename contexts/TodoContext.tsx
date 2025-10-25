import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { getTodos } from '@/utils/todos';

interface Todo {
  id: number;
  task: string;
  isCompleted: boolean;
  created_at?: string;
}

interface TodoContextType {
  todos: Todo[];
  fetchTodos: () => Promise<void>;
  refreshTodos: () => Promise<void>;
  isLoading: boolean;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export const TodoProvider = ({ children }: { children: ReactNode }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchTodos = async () => {
    setIsLoading(true);
    try {
      const todosData = await getTodos();
      setTodos(todosData || []);
    } catch (error) {
      console.error('Error fetching todos:', error);
      setTodos([]);
    } finally {
      setIsLoading(false);
    }
  };

  const refreshTodos = async () => {
    await fetchTodos();
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <TodoContext.Provider value={{ todos, fetchTodos, refreshTodos, isLoading }}>
      {children}
    </TodoContext.Provider>
  );
};

export const useTodos = () => {
  const context = useContext(TodoContext);
  if (context === undefined) {
    throw new Error('useTodos must be used within a TodoProvider');
  }
  return context;
};