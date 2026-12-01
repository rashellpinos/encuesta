const TextAnswer = ({ questionId }) => {
  const handleChange = (event) => {
    console.log(`Escribiste en la pregunta ${questionId}: ${event.target.value}`);
  };

  return (
    <textarea
      id={`question-${questionId}-answer`}
      name={`question-${questionId}`}
      rows={4}
      aria-label="Tu respuesta"
      onChange={handleChange}
    />
  );
};

export default TextAnswer;