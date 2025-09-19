import { useEffect, useState } from "react";
import "./App.css";

const API_USERS = "https://jsonplaceholder.typicode.com/users";
const API_TODOS = "https://jsonplaceholder.typicode.com/todos";

interface Tarefa {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}



function App() {
  const [usuarios, setUsuarios] = useState<User[]>([]);
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [usuarioAtivo, setUsuarioAtivo] = useState<number>(0);

  // Carregar usuários e tarefas
  useEffect(() => {
    const carregar = async () => {
      const resUsers = await fetch(API_USERS);
      const users = await resUsers.json();
      setUsuarios(users);

      const resTodos = await fetch(API_TODOS);
      const todos = await resTodos.json();
      setTarefas(todos);

      setUsuarioAtivo(users[0]?.id || null);
    };
    carregar();
  }, []);

  // Função para concluir tarefa
  const concluirTarefa = async (id: number) => {
    await fetch(`${API_TODOS}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: true }),
    });

    setTarefas((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed:true } : t))
    ); 
  };

  // Função para deletar tarefa
  const deletarTarefa = async (id: number) => {
    await fetch(`${API_TODOS}/${id}`, { method: "DELETE" });
    setTarefas((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="app">
      <h1>Lista de Tarefas</h1>

      {/* Abas de usuários */}
      <div className="tabs">
        {usuarios.map((user) => (
          <button
            key={user.id}
            className={`tab ${usuarioAtivo === user.id ? "active" : ""}`}
            onClick={() => setUsuarioAtivo(user.id)}
          >
            {user.name}
          </button>
        ))}
      </div>

      {/* Lista de tarefas */}
      <div className="tarefas">
        {tarefas
          .filter((t) => t.userId === usuarioAtivo)
          .map((t) => (
            <div
              key={t.id}
              className={`tarefa ${t.completed ? "completed" : ""}`}
            >
              <span>{t.title}</span>
              <div>
                <button onClick={() => concluirTarefa(t.id)}>✔</button>
                <button onClick={() => deletarTarefa(t.id)}>🗑</button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

export default App;
