const TextAnswer = ({ questionId }) => (
  <textarea
    id={`question-${questionId}-answer`}
    name={`question-${questionId}`}
    rows={4}
    aria-label="Tu respuesta"
  />
);

export default TextAnswer;