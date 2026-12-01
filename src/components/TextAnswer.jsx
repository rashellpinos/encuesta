const TextAnswer = ({ questionId, onAnswer }) => {
  const handleChange = (event) => {
    onAnswer(questionId, event.target.value);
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