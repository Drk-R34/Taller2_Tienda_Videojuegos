import { Link } from "react-router-dom";

function PaginaNoEncontrada() {
  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "80px",
      }}
    >
      <h1>404</h1>

      <h2>Página no encontrada</h2>

      <p>La ruta que intentas visitar no existe.</p>

      <Link to="/">Volver al inicio</Link>
    </div>
  );
}

export default PaginaNoEncontrada;
