import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [
    { id: '1', text: 'Master Redux Toolkit', completed: false, isPriority: true },
    { id: '2', text: 'Build a premium UI', completed: true, isPriority: false },
    { id: '3', text: 'Add micro-animations', completed: false, isPriority: false },
  ],
  filter: 'all', // all, active, completed
};

export const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.items.unshift({
        id: Date.now().toString(),
        text: action.payload.text,
        completed: false,
        isPriority: action.payload.isPriority || false,
      });
    },
    toggleTodo: (state, action) => {
      const todo = state.items.find(item => item.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    removeTodo: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    togglePriority: (state, action) => {
      const todo = state.items.find(item => item.id === action.payload);
      if (todo) {
        todo.isPriority = !todo.isPriority;
      }
    }
  },
});

export const { addTodo, toggleTodo, removeTodo, setFilter, togglePriority } = todoSlice.actions;

export default todoSlice.reducer;
