const TextAnswer = ({ questionId, value, onAnswer }) => {
  const handleChange = (event) => {
    onAnswer(questionId, event.target.value);
  };

  return (
    <textarea
      id={`question-${questionId}-answer`}
      name={`question-${questionId}`}
      rows={4}
      aria-label="Tu respuesta"
      value={value}
      onChange={handleChange}
    />
  );
};

export default TextAnswer;