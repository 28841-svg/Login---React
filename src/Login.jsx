import React from 'react';
import './Login.css';

const Login = () => {
  return (
    <div className="doritos-container">
      
  
      <div className="doritos-banner">
        <div className="doritos-overlay">
          <h1>Sinta o Sabor Intenso</h1>
          <p>Experimente a explosao do Doritos</p>
        </div>
      </div>


      <div className="doritos-area">
        <div className="doritos-box">
          
          <div className="doritos-logo">
            <span className="doritos-triangulo"></span> <strong>Doritos</strong>
          </div>

          <h2>Entrar</h2>

          <form onSubmit={(e) => e.preventDefault()}>
            
            <div className="doritos-1">
              <label htmlFor="login">Usuario</label>
              <input 
                type="text" 
                id="login" 
                placeholder="Digite seu usuario" 
                autoComplete="usuario"
              />
            </div>

            <div className="doritos-1">
              <label htmlFor="senha">Senha</label>
              <input 
                type="password" 
                id="senha" 
                placeholder="Digite sua senha" 
              />
            </div>

            <button type="submit" className="doritos-btn">
              ACESSAR
            </button>
            
            <a href="#" className="doritos-senha">
              Esqueceu a senha?
            </a>

          </form>
        </div>
      </div>

    </div>
  );
};

export default Login;