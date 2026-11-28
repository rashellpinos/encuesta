const AdminQuestionForm = () => (
  <form className="admin-question-form">
    <div className="field">
      <label htmlFor="admin-text">Texto de la pregunta</label>
      <input id="admin-text" type="text" />
    </div>

    <div className="field">
      <label htmlFor="admin-type">Tipo</label>
      <select id="admin-type">
        <option value="single">Opción única</option>
        <option value="text">Texto libre</option>
      </select>
    </div>

    <div className="field">
      <label htmlFor="admin-options">Opciones (una por línea)</label>
      <textarea id="admin-options" rows={4} />
    </div>

    <div className="field">
      <input id="admin-required" type="checkbox" />
      <label htmlFor="admin-required">Obligatoria</label>
    </div>

    <button type="button">Agregar pregunta</button>
  </form>
);

export default AdminQuestionForm;