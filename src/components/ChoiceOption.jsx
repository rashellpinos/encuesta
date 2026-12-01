const ChoiceOption = ({ questionId, option, onAnswer }) => {
  const handleChange = () => {
    onAnswer(questionId, option.value);
  };

  return (
    <div className="choice-option">
      <input
        type="radio"
        id={`question-${questionId}-${option.value}`}
        name={`question-${questionId}`}
        value={option.value}
        onChange={handleChange}
      />
      <label htmlFor={`question-${questionId}-${option.value}`}>
        {option.label}
      </label>
    </div>
  );
};

export default ChoiceOption;