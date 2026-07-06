import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import "./App.css";

import data from "./data/videojuegos";

import Navbar from "./components/Navbar";
import TablaVideojuegos from "./components/TablaVideojuegos";
import FormularioVideojuego from "./components/FormularioVideojuego";
import PaginaNoEncontrada from "./components/PaginaNoEncontrada";

function App() {
  const [videojuegos, setVideojuegos] = useState(data);

  // Agregar videojuego
  const agregarVideojuego = (nuevoVideojuego) => {
    const nuevo = {
      ...nuevoVideojuego,
      id: Date.now(),
    };

    setVideojuegos([...videojuegos, nuevo]);
  };

  // Eliminar videojuego
  const eliminarVideojuego = (id) => {
    setVideojuegos(videojuegos.filter((juego) => juego.id !== id));
  };

  // Editar videojuego
  const editarVideojuego = (videojuegoActualizado) => {
    setVideojuegos(
      videojuegos.map((juego) =>
        juego.id === videojuegoActualizado.id ? videojuegoActualizado : juego,
      ),
    );
  };

  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <TablaVideojuegos
              videojuegos={videojuegos}
              onEliminar={eliminarVideojuego}
            />
          }
        />

        <Route
          path="/nuevo"
          element={
            <FormularioVideojuego
              agregarVideojuego={agregarVideojuego}
              editarVideojuego={editarVideojuego}
            />
          }
        />

        <Route path="*" element={<PaginaNoEncontrada />} />
      </Routes>
    </>
  );
}

export default App;
