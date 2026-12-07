import { useContext } from "react";
import { NavLink } from "react-router-dom";
import contexto from "../context/Contexto";
import Swal from "sweetalert2";

const Home = () => {
  const { usuario, cerrar_sesion } = useContext(contexto);

  const logout = () => {
    Swal.fire({
      icon: "success",
      title: "Cerrando sesión",
      text: "Estás saliendo de tu cuenta...",
      confirmButtonColor: "#c87d8b"
    });
    cerrar_sesion();
  };

  return (
    <div className="home-full-layout">
      <header className="home-navbar">
        <div className="home-navbar-user">
          <span className="home-badge home-badge-lg">Home</span>
          <p className="home-welcome">Bienvenid@</p>
          <span className="home-user-email">
            {usuario?.usuario || usuario?.email}
          </span>
        </div>
      </header>

      <main className="home-iframe-container">
        <iframe
          src="https://andreateran01.github.io/API_LIBROS_PF/"
          title="API Libros"
          className="api-libros-full-iframe"
        />
      </main>

      <footer className="home-bottom-bar">
        <div className="home-bottom-actions">
          <button type="button" onClick={logout} className="home-btn-secondary">
            Cerrar Sesión
          </button>
          <NavLink to="/login" className="home-btn-primary">
            Iniciar sesión
          </NavLink>
        </div>
      </footer>
    </div>
  );
};

export default Home;