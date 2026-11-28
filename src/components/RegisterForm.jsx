const RegisterForm = () => (
  <form className="register-form">
    <div className="field">
      <label htmlFor="register-name">Nombre</label>
      <input id="register-name" type="text" />
    </div>

    <div className="field">
      <label htmlFor="register-email">Correo</label>
      <input
        id="register-email"
        type="email"
        aria-describedby="email-hint"
      />
      <p id="email-hint">Usa tu correo institucional.</p>
    </div>

    <div className="field">
      <label htmlFor="register-career">Carrera</label>
      <input id="register-career" type="text" />
    </div>

    <button type="button">Comenzar encuesta</button>
  </form>
);

export default RegisterForm;