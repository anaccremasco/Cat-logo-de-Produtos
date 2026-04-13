import React, { useState } from "react";
import styles from "./App.module.css";

function App() {
  // 1. Base de dados centralizada
  const todosOsProdutos = [
    { id: 1, nome: "Teclado Mecânico", categoria: "Periféricos", preco: 250.0 },
    { id: 2, nome: "Mouse Gamer", categoria: "Periféricos", preco: 120.0 },
    { id: 3, nome: "Monitor 24 polegadas", categoria: "Telas", preco: 800.0 },
    { id: 4, nome: "Headset Bluetooth", categoria: "Áudio", preco: 180.0 },
    { id: 5, nome: "Microfone Condensador", categoria: "Áudio", preco: 300.0 }
  ];

  // 2. Estado para controlar o filtro
  const [categoriaAtiva, setCategoriaAtiva] = useState("Todos");

  // Lista de categorias para gerar os botões automaticamente
  const categoriasMenu = ["Todos", "Periféricos", "Telas", "Áudio"];

  // 3. Lógica de Filtragem Otimizada
  const produtosFiltrados = todosOsProdutos.filter((produto) => 
    categoriaAtiva === "Todos" ? true : produto.categoria === categoriaAtiva
  );

  return (
    <div className={styles.container}>
      <h1>Catálogo Tech 🖥️</h1>
      
      {/* 4. Geração dinâmica dos botões de filtro */}
      <div className={styles.botoesFiltro}>
        {categoriasMenu.map((cat) => (
          <button 
            key={cat}
            onClick={() => setCategoriaAtiva(cat)}
            className={categoriaAtiva === cat ? styles.btnAtivo : ""}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Informativo dinâmico */}
      <p className={styles.avisoCategoria}>
        Exibindo: <strong>{categoriaAtiva}</strong> 
        <span> ({produtosFiltrados.length} {produtosFiltrados.length === 1 ? 'item' : 'itens'})</span>
      </p>

      {/* 5. Renderização da Grid Filtrada */}
      <div className={styles.gradeProdutos}>
        {produtosFiltrados.map((produto) => (
          <article key={produto.id} className={styles.card}>
            <h3>{produto.nome}</h3>
            <span className={styles.badge}>{produto.categoria}</span>
            <p className={styles.preco}>R$ {produto.preco.toFixed(2)}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default App;