import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import "../App.css";
import { Formik, Field, Form, ErrorMessage } from "formik";
import { clearMessage } from "../slices/sliceMessage";
import { register } from "../slices/sliceAuth";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faLock, faUser } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [successful, setSuccessful] = useState(false);
  const navigate = useNavigate();
  const { message } = useSelector((state) => state.message);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(clearMessage());
  }, [dispatch]);

  const initialValues = {
    username: "",
    email: "",
    password: "",
  };

  const validationSchema = Yup.object().shape({
    username: Yup.string()
      .test(
        "len",
        "O nome precisa ter entre 3 e 20 caracteres.",
        (val) =>
          val && val.toString().length >= 3 && val.toString().length <= 20
      )
      .required("Esse campo e obrigatorio!"),
    email: Yup.string()
      .email("Este nao e um email valido.")
      .required("Esse campo e obrigatorio!"),
    password: Yup.string()
      .test(
        "len",
        "A senha deve conter no minimo 6 caracteres",
        (val) => val && val.toString().length >= 6 && val.toString().length < 40
      )
      .required("Esse campo e obrigatorio!"),
  });

  const handleRegister = (formValue) => {
    const { username, email, password } = formValue;

    setSuccessful(false);
    dispatch(register({ username, email, password }))
      .unwrap()
      .then(() => {
        setSuccessful(true);
        setTimeout(() => navigate("/"), 1500);
      })
      .catch(() => {
        setSuccessful(false);
      });
  };

  return (
    <div className="auth-page">
      <div className="auth-card auth-card-register">
        <div className="auth-topline">
          <span className="auth-chip">Novo Jogador</span>
          <div className="auth-lights" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleRegister}
        >
          <Form className="auth-form">
            <div className="auth-header">
              <h1>Crie sua conta</h1>
              <p className="auth-subtitle">
                Monte seu perfil para entrar no jogo.
              </p>
            </div>

            {!successful && (
              <>
                <div className="auth-fields auth-fields-register">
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
                        placeholder="Nome de usuário"
                        type="text"
                        className="auth-input"
                        autoComplete="username"
                      />
                    </div>
                    <div className="auth-error-slot">
                      <ErrorMessage
                        name="username"
                        className="error auth-error"
                        component="div"
                      />
                    </div>
                  </div>

                  <div className="auth-input-group">
                    <label htmlFor="email" className="auth-label">
                      Email
                    </label>
                    <div className="auth-input-shell">
                      <div className="auth-icon-wrapper">
                        <FontAwesomeIcon className="icon" icon={faEnvelope} />
                      </div>
                      <Field
                        name="email"
                        placeholder="Seu melhor email"
                        type="email"
                        className="auth-input"
                        autoComplete="email"
                      />
                    </div>
                    <div className="auth-error-slot">
                      <ErrorMessage
                        name="email"
                        className="error auth-error"
                        component="div"
                      />
                    </div>
                  </div>

                  <div className="auth-input-group auth-input-group-wide">
                    <label htmlFor="password" className="auth-label">
                      Senha
                    </label>
                    <div className="auth-input-shell">
                      <div className="auth-icon-wrapper">
                        <FontAwesomeIcon className="icon" icon={faLock} />
                      </div>
                      <Field
                        name="password"
                        placeholder="Crie uma senha"
                        type="password"
                        className="auth-input"
                        autoComplete="new-password"
                      />
                    </div>
                    <div className="auth-error-slot">
                      <ErrorMessage
                        name="password"
                        className="error auth-error"
                        component="div"
                      />
                    </div>
                  </div>
                </div>

                <div className="auth-actions">
                  <button type="submit" className="auth-submit">
                    Criar cadastro
                  </button>

                  <p className="auth-switch">
                    Ja tem conta?
                    <button
                      type="button"
                      className="auth-inline-button"
                      onClick={() => navigate("/login")}
                    >
                      Fazer login
                    </button>
                  </p>
                </div>
              </>
            )}

            {successful && (
              <div className="auth-success-panel">
                <div className="auth-success-badge">Cadastro concluido</div>
                <p className="auth-success-copy">
                  Seu lugar no palco esta pronto. Redirecionando para a tela
                  inicial...
                </p>
              </div>
            )}

            {message && (
              <div
                className={`auth-message ${
                  successful
                    ? "auth-message-success"
                    : "auth-message-error"
                }`}
                role="alert"
              >
                {message}
              </div>
            )}
          </Form>
        </Formik>
      </div>
    </div>
  );
};

export default Register;
