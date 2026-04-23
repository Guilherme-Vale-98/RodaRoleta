import React, { useEffect, useState } from "react";
import "../App.css";
import { login } from "../slices/sliceAuth";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import { Formik, Field, Form, ErrorMessage } from "formik";
import { clearMessage } from "../slices/sliceMessage";
import { Navigate, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock, faUser } from "@fortawesome/free-solid-svg-icons";

const Login = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { isLoggedIn } = useSelector((state) => state.auth);
  const { message } = useSelector((state) => state.message);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(clearMessage());
  }, [dispatch]);

  const initialValues = {
    username: "",
    password: "",
  };

  const validationSchema = Yup.object().shape({
    username: Yup.string().required("Esse campo e obrigatorio!"),
    password: Yup.string().required("Esse campo e obrigatorio!"),
  });

  const handleLogin = (formValue) => {
    const { username, password } = formValue;
    setLoading(true);
    dispatch(login({ username, password }))
      .unwrap()
      .catch(() => {
        setLoading(false);
      });
  };

  if (isLoggedIn) {
    return <Navigate to="/" />;
  }

  return (
    <div className="auth-page">
      <div className="auth-card auth-card-login">
        <div className="auth-topline">
          <span className="auth-chip">Roleta Show</span>
          <div className="auth-lights" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleLogin}
        >
          <Form className="auth-form">
            <div className="auth-header">
              <p className="auth-kicker">Entre no palco</p>
              <h1>Entre na roleta</h1>
              <p className="auth-subtitle">Faca login para jogar e marcar pontos.</p>
            </div>

            <div className="auth-fields">
              <div className="auth-input-group">
                <label htmlFor="username" className="auth-label">
                  Usuario
                </label>
                <div className="auth-input-shell">
                  <div className="auth-icon-wrapper">
                    <FontAwesomeIcon className="icon" icon={faUser} />
                  </div>
                  <Field
                    name="username"
                    type="text"
                    placeholder="Seu usuario"
                    className="auth-input"
                    autoComplete="username"
                  />
                </div>
                <div className="auth-error-slot">
                  <ErrorMessage
                    name="username"
                    component="div"
                    className="error auth-error"
                  />
                </div>
              </div>

              <div className="auth-input-group">
                <label htmlFor="password" className="auth-label">
                  Senha
                </label>
                <div className="auth-input-shell">
                  <div className="auth-icon-wrapper">
                    <FontAwesomeIcon className="icon" icon={faLock} />
                  </div>
                  <Field
                    name="password"
                    placeholder="Sua senha"
                    type="password"
                    className="auth-input"
                    autoComplete="current-password"
                  />
                </div>
                <div className="auth-error-slot">
                  <ErrorMessage
                    name="password"
                    component="div"
                    className="error auth-error"
                  />
                </div>
              </div>
            </div>

            <div className="auth-actions">
              <button type="submit" className="auth-submit" disabled={loading}>
                <span>{loading ? "Entrando..." : "Entrar e jogar"}</span>
              </button>

              <p className="auth-switch">
                Ainda nao tem conta?
                <button
                  type="button"
                  className="auth-inline-button"
                  onClick={() => navigate("/register")}
                >
                  Criar cadastro
                </button>
              </p>
            </div>

            {message && (
              <div className="auth-message auth-message-error" role="alert">
                {message}
              </div>
            )}
          </Form>
        </Formik>
      </div>
    </div>
  );
};

export default Login;
