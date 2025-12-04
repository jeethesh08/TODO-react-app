import React, { useState } from "react";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

 
  const addTodo = () => {
    if (todo.trim() === "") return;
    setTodos([...todos, { text: todo, completed: false }]);
    setTodo("");
  };

  
  const toggleTodo = (index) => {
    const updated = [...todos];
    updated[index].completed = !updated[index].completed;
    setTodos(updated);
  };

 
  const deleteTodo = (index) => {
    const updated = todos.filter((_, i) => i !== index);
    setTodos(updated);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Todo App</h1>
      <h5>By Jeethesh K</h5>

      <div style={styles.inputContainer}>
        <input
          type="text"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
          placeholder="Enter a task..."
          style={styles.input}
        />
        <button onClick={addTodo} style={styles.addBtn}>Add</button>
      </div>

      <ul style={styles.list}>
        {todos.map((item, index) => (
          <li key={index} style={styles.listItem}>
            <span
              onClick={() => toggleTodo(index)}
              style={{
                textDecoration: item.completed ? "line-through" : "none",
                cursor: "pointer",
                flex: 1,
              }}
            >
              {item.text}
            </span>
            <button onClick={() => deleteTodo(index)} style={styles.deleteBtn}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}


const styles = {





  container: {
    width: "400px",
    margin: "60px auto",
    padding: "20px",
    borderRadius: "12px",
    background: "#42287eff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    alignItems: "center",
  },
  title: {
    textAlign: "center",
    marginBottom: "15px",
  },
  inputContainer: {
    display: "flex",
    gap: "10px",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #0c0c0cff",
  },
  addBtn: {
    padding: "10px 15px",
    background: "#4CAF50",
    color: "#100f0fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  list: {
    marginTop: "20px",
    listStyle: "none",
    padding: 0,
  },
  listItem: {
    display: "flex",
    alignItems: "center",
    background: "#40a41cff",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "8px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  deleteBtn: {
    padding: "6px 10px",
    background: "red",
    color: "#a72d2dff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  }
};

export default App;
