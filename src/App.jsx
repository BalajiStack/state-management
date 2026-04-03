import { useState, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTodo, toggleTodo, removeTodo, setFilter, togglePriority } from './store/todoSlice';
import { Plus, Trash2, Star, CheckCircle2, ListTodo } from 'lucide-react';

function App() {
  const [inputText, setInputText] = useState('');
  const dispatch = useDispatch();
  const { items, filter } = useSelector((state) => state.todos);

  const filteredItems = useMemo(() => {
    switch (filter) {
      case 'active':
        return items.filter(t => !t.completed);
      case 'completed':
        return items.filter(t => t.completed);
      default:
        return items;
    }
  }, [items, filter]);

  const stats = {
    total: items.length,
    active: items.filter(t => !t.completed).length,
    completed: items.filter(t => t.completed).length
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (inputText.trim()) {
      dispatch(addTodo({ text: inputText.trim() }));
      setInputText('');
    }
  };

  return (
    <div className="app-container">
      <header>
        <h1>Daily Focus</h1>
        <p className="subtitle">Manage your tasks with Redux Toolkit</p>
      </header>

      <form onSubmit={handleAdd} className="input-group">
        <div className="input-container">
          <input
            type="text"
            className="task-input"
            placeholder="What needs to be done?"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
        </div>
        <button type="submit" className="btn-add" disabled={!inputText.trim()}>
          <Plus size={20} />
          <span>Add</span>
        </button>
      </form>

      <nav className="filters">
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => dispatch(setFilter('all'))}
        >
          All Tasks
        </button>
        <button 
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
          onClick={() => dispatch(setFilter('active'))}
        >
          Active
        </button>
        <button 
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => dispatch(setFilter('completed'))}
        >
          Completed
        </button>
      </nav>

      {filteredItems.length === 0 ? (
        <div className="empty-state">
          <ListTodo size={48} strokeWidth={1} className="empty-icon" />
          <p>{filter === 'all' ? 'Your task list is empty' : `No ${filter} tasks found`}</p>
        </div>
      ) : (
        <ul className="task-list">
          {filteredItems.map(task => (
            <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
              <div className="task-content">
                <input
                  type="checkbox"
                  className="checkbox"
                  checked={task.completed}
                  onChange={() => dispatch(toggleTodo(task.id))}
                  title="Toggle Completion"
                />
                <span className="task-text">{task.text}</span>
                {task.isPriority && <span className="badge">Priority</span>}
              </div>
              <div className="actions">
                <button 
                  className="btn-icon priority"
                  onClick={() => dispatch(togglePriority(task.id))}
                  title="Mark as Priority"
                >
                  <Star size={18} fill={task.isPriority ? "var(--accent)" : "none"} stroke={task.isPriority ? "var(--accent)" : "currentColor"} />
                </button>
                <button 
                  className="btn-icon delete"
                  onClick={() => dispatch(removeTodo(task.id))}
                  title="Delete Task"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="stats">
        <div className="stat-item">Total: <strong>{stats.total}</strong></div>
        <div className="stat-item">Active: <strong>{stats.active}</strong></div>
        <div className="stat-item">Done: <strong>{stats.completed}</strong></div>
      </div>
    </div>
  );
}

export default App;
