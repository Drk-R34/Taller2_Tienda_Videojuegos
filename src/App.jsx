import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import AlertaNotificacion from "./components/AlertaNotificacion";

import "./App.css";

import data from "./data/videojuegos";

import Navbar from "./components/Navbar";
import TablaVideojuegos from "./components/TablaVideojuegos";
import FormularioVideojuego from "./components/FormularioVideojuego";
import PaginaNoEncontrada from "./components/PaginaNoEncontrada";

function App() {
  const [videojuegos, setVideojuegos] = useState(() => {
    const datosGuardados = localStorage.getItem("lista_videojuegos");

    return datosGuardados ? JSON.parse(datosGuardados) : data;
  });

  const [mensajeToast, setMensajeToast] = useState("");

  useEffect(() => {
    localStorage.setItem("lista_videojuegos", JSON.stringify(videojuegos));
  }, [videojuegos]);

  // Agregar videojuego
  const agregarVideojuego = (nuevoVideojuego) => {
    const nuevo = {
      ...nuevoVideojuego,
      id: Date.now(),
    };

    setVideojuegos([...videojuegos, nuevo]);
    setMensajeToast("Videojuego agregado correctamente.");
  };

  // Eliminar videojuego
  const eliminarVideojuego = (id) => {
    setVideojuegos(videojuegos.filter((juego) => juego.id !== id));
    setMensajeToast("Videojuego eliminado correctamente.");
  };

  // Editar videojuego
  const editarVideojuego = (videojuegoActualizado) => {
    setVideojuegos(
      videojuegos.map((juego) =>
        juego.id === videojuegoActualizado.id ? videojuegoActualizado : juego,
      ),
    );
    setMensajeToast("Videojuego actualizado correctamente.");
  };

  return (
    <>
      <Navbar />
      {mensajeToast && (
        <AlertaNotificacion
          mensaje={mensajeToast}
          onCerrar={() => setMensajeToast("")}
        />
      )}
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
