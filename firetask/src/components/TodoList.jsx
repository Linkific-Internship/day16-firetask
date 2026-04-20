import { useState, useEffect } from "react";
import { db } from "../firebase/config";
import {
  collection, addDoc, deleteDoc, updateDoc,
  doc, onSnapshot, query, where, orderBy, serverTimestamp
} from "firebase/firestore";

export default function TodoList({ user }) {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    const q = query(
      collection(db, "todos"),
      where("uid", "==", user.uid),
      orderBy("createdAt", "desc")
    );

    const unsub = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setTodos(data);
    });

    return () => unsub();
  }, [user]);

  const addTodo = async () => {
    if (!text.trim()) return;
    await addDoc(collection(db, "todos"), {
      text,
      completed: false,
      uid: user.uid,
      createdAt: serverTimestamp()
    });
    setText("");
  };

  const toggleTodo = async (id, completed) => {
    await updateDoc(doc(db, "todos", id), { completed: !completed });
  };

  const deleteTodo = async (id) => {
    await deleteDoc(doc(db, "todos", id));
  };

  return (
    <div className="todo-container">
      <h2>My Tasks</h2>
      <div className="todo-input-row">
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => e.key === "Enter" && addTodo()}
          placeholder="Add a new task..."
        />
        <button className="btn-add" onClick={addTodo}>Add</button>
      </div>

      {todos.length === 0 && <p className="empty-msg">No tasks yet. Add one above! 🔥</p>}

      <ul className="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className="todo-item">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id, todo.completed)}
            />
            <span className={`todo-text ${todo.completed ? "done" : ""}`}>
              {todo.text}
            </span>
            <button className="btn-delete" onClick={() => deleteTodo(todo.id)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}