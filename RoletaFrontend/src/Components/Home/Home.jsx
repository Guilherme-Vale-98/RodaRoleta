import React, { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../slices/sliceAuth";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCirclePlay,
  faRightFromBracket,
  faDoorOpen,
  faUserPlus,
} from "@fortawesome/free-solid-svg-icons";

const Home = () => {
  const { user: currentUser } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logOut = useCallback(() => {
    dispatch(logout());
  }, [dispatch]);

  return (
    <div className="menu-page">
      <div className="menu-card">
        <div className="menu-topline">
          <span className="menu-chip">
            {currentUser ? "Painel do Jogador" : "Entrada Principal"}
          </span>
          <div className="menu-lights" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>

        <div className="menu-header">
          {currentUser ? (
            <>
              <p className="menu-kicker">Pronto para a rodada</p>
              <h1>Bem-vindo, {currentUser.username}</h1>
              <p className="menu-subtitle">
                Sua sessão esta ativa. Entre no jogo ou encerre a sessão quando
                quiser.
              </p>
            </>
          ) : (
            <>
              <p className="menu-kicker">Abertura do show</p>
              <h1>Entre na roleta</h1>
              <p className="menu-subtitle">
                Faca login para continuar ou crie uma conta para comecar a
                jogar.
              </p>
            </>
          )}
        </div>

        <div className="menu-actions">
      {currentUser ? (
        <>
              <button
                className="menu-button menu-button-primary"
                onClick={() => navigate("/match")}
              >
                <span className="menu-button-icon">
                  <FontAwesomeIcon icon={faCirclePlay} />
                </span>
                <span className="menu-button-copy">
                  <strong>Jogar</strong>
                  <small>Entrar na partida agora</small>
                </span>
              </button>

              <button
                className="menu-button menu-button-secondary"
                onClick={logOut}
              >
                <span className="menu-button-icon">
                  <FontAwesomeIcon icon={faRightFromBracket} />
                </span>
                <span className="menu-button-copy">
                  <strong>Logout</strong>
                  <small>Sair da sessão atual</small>
                </span>
              </button>
        </>
      ) : (
        <>
              <button
                className="menu-button menu-button-primary"
                onClick={() => navigate("/login")}
              >
                <span className="menu-button-icon">
                  <FontAwesomeIcon icon={faDoorOpen} />
                </span>
                <span className="menu-button-copy">
                  <strong>Login</strong>
                  <small>Entrar com a sua conta</small>
                </span>
              </button>

              <button
                className="menu-button menu-button-secondary"
                onClick={() => navigate("/register")}
              >
                <span className="menu-button-icon">
                  <FontAwesomeIcon icon={faUserPlus} />
                </span>
                <span className="menu-button-copy">
                  <strong>Registre-se</strong>
                  <small>Criar um novo jogador</small>
                </span>
              </button>
        </>
      )}
        </div>
      </div>
    </div>
  );
};

export default Home;
