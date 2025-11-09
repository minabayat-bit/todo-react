import { useState } from "react";

import { useTodoStore } from "./store/toDoStore";

function App() {
  const [text, setText] = useState("");
  const [edited, setEdited] = useState<number | null>(null);
  const { todos, addTodo, toggleTodo, removeTodo, clearTodos, editTodo } =
    useTodoStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      if (edited !== null) {
        editTodo(edited, text);
        setEdited(null);
      } else {
        addTodo(text);
      }
      setText("");
    }
  };

  return (
    <main className="max-w-xl  mx-auto px-8 py-20 bg-white flex flex-col justify-center items-center mt-40 shadow-2xl">
      <h1 className="text-3xl pt-4 text-[#063251] tracking-wider font-bold text-center mb-6">
        Grocery Bud
      </h1>

      <form onSubmit={handleSubmit} className="flex mb-4">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-1 px-4 py-1 w-100 border-none bg-[#f1f5f8] rounded-l-md"
          placeholder="e.g bread..."
        />
        <button
          type="submit"
          className="bg-[#a5d5f8] hover:text-white transition-all duration-500 cursor-pointer tracking-widest px-4 py-1 rounded-r-lg"
        >
          Submit
        </button>
      </form>

      <ul className="space-y-2">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex w-120 rounded-2xl justify-between items-center hover:bg-[#f1f5f8] hover:text-gray-500 cursor-pointer transition-all bg-white p-2"
          >
            <span
              onClick={() => toggleTodo(todo.id)}
              className={`cursor-pointer ${
                todo.completed ? "line-through text-gray-400" : ""
              }`}
            >
              {todo.text}
            </span>
            <div className="flex flex-row gap-2 items-center">
              <svg
                onClick={() => {
                  setText(todo.text);
                  setEdited(todo.id);
                }}
                fill="#000000"
                width="18px"
                height="18px"
                viewBox="0 0 0.54 0.54"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M0.472 0.27a0.022 0.022 0 0 0 -0.022 0.022v0.135a0.022 0.022 0 0 1 -0.022 0.022H0.112a0.022 0.022 0 0 1 -0.022 -0.022V0.112a0.022 0.022 0 0 1 0.022 -0.022h0.135a0.022 0.022 0 0 0 0 -0.045H0.112a0.068 0.068 0 0 0 -0.068 0.068v0.315a0.068 0.068 0 0 0 0.068 0.068h0.315a0.068 0.068 0 0 0 0.068 -0.068v-0.135a0.022 0.022 0 0 0 -0.022 -0.022m-0.337 0.017V0.383a0.022 0.022 0 0 0 0.022 0.022h0.095a0.022 0.022 0 0 0 0.016 -0.007l0.156 -0.156L0.488 0.18a0.022 0.022 0 0 0 0 -0.032l-0.095 -0.097a0.022 0.022 0 0 0 -0.032 0l-0.063 0.064 -0.156 0.156a0.022 0.022 0 0 0 -0.007 0.016m0.242 -0.188 0.064 0.064 -0.032 0.032 -0.064 -0.064ZM0.18 0.296l0.133 -0.133 0.064 0.064L0.244 0.36H0.18Z" />
              </svg>
              <button
                onClick={() => removeTodo(todo.id)}
                className="text-red-500 hover:text-red-700"
              >
                ✕
              </button>
            </div>
          </li>
        ))}
      </ul>
      {todos.length > 0 && <button onClick={clearTodos} 
      className="mt-5 text-red-500 tracking-widest cursor-pointer">clear items</button>}
    </main>
  );
}

export default App;
