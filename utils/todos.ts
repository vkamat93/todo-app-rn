import { supabase } from './supabase';

export const getTodos = async () => {
    const { data, error } = await supabase
          .from('todos')
          .select('*');
    if (error) {
        console.error('Error fetching todos:', error);
        return [];
    }
    return data;
}

export const addTodo = async (todoText: string) => {
    const { data, error } = await supabase
  .from('todos')
  .insert([
    { task: todoText, isCompleted: false },
  ])
  .select()

  if (error) {
        console.error('Error adding todo:', error);
        return null;
    }

  return data;
}

export const toggleTodo = async (id: number) => {
    // First get the current state
    const { data: currentTodo, error: fetchError } = await supabase
        .from('todos')
        .select('isCompleted')
        .eq('id', id)
        .single();

    if (fetchError) {
        console.error('Error fetching todo:', fetchError);
        return null;
    }

    // Then update with the toggled value
    const { data, error } = await supabase
        .from('todos')
        .update({ isCompleted: !currentTodo.isCompleted })
        .eq('id', id)
        .select();

    if (error) {
        console.error('Error toggling todo:', error);
        return null;
    }
    return data;
}

 export const updateTodo = async (id: number, task: string) => {
    const { data, error } = await supabase
        .from('todos')
        .update({ task })
        .eq('id', id)
        .select();

    if (error) {
        console.error('Error updating todo:', error);
        return null;
    }
    return data;
}

export const deleteTodo = async (id: number) => {
    const { data, error } = await supabase
        .from('todos')
        .delete()
        .eq('id', id)
        .select();

    if (error) {
        console.error('Error deleting todo:', error);
        return null;
    }
    return data;
}

export const deleteAllTodos = async () => {
    const { data, error } = await supabase
        .from('todos')
        .delete()
        .neq('id', 0)
        .select();

    if (error) {
        console.error('Error deleting all todos:', error);
        return null;
    }
    return data;
}