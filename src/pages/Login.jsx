import { useState } from 'react';
import styles from './Login.module.css';

function Login() {
  // Criando a função para evitar o erro fatal
  const handleSubmit = (e) => {
    e.preventDefault(); // Evita que a página recarregue ao enviar o formulário
    console.log("Formulário enviado!");
  };

  return (
    <div className={styles.loginwrapper}>

      {/* Lado esquerdo */}
      <div className={styles.loginhero}>
        <div className={styles.loginherotext}>
          <h1>Logitech Experience</h1>
          <p>Tecnologia que conecta você ao futuro</p>
        </div>
      </div>

      {/* Lado direito */}
      <div className={styles.loginpanel}>
        <div className={styles.logincard}>

          <div className={styles.loginheader}>
            LOGITECH
          </div>

          {/* Troquei a cor para #333 porque o fundo do painel é branco. 
              Se ficasse #fff (branco no branco), o texto ficaria invisível! */}
          <h2 style={{ color: "#333", marginBottom: "15px" }}>
            Acessar Conta
          </h2>

          <form onSubmit={handleSubmit}>

            <div className={styles.formgroup}>
              <label>Email</label>
              <input
                type="email"
                placeholder="Digite seu email"
                autoComplete="email"
                required
              />
            </div>

            <div className={styles.formgroup}>
              <label>Senha</label>
              <input
                type="password"
                placeholder="Digite sua senha"
                autoComplete="current-password"
                required
              />
            </div>

            <button type="submit" className={styles.loginbutton}>
              Entrar
            </button>

            {/* Faltou a tag <a> para o link no seu código original */}
            <a href="#" className={styles.loginlink}>
              Esqueceu sua senha?
            </a>

          </form>

        </div>
      </div>

    </div>
  );
}

export default Login;