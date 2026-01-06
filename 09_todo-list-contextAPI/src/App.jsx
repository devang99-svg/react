import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

export default function App() {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">📌 React Todo List</h1>
      <TodoForm />
      <TodoList />
    </div>
  );
}
