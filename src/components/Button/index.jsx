const Button = ({ label }) => {
  const showLabelAlert = () => {
    alert(`A label desse botão é ${label}`);
  };

  return (
    <button onClick={showLabelAlert}>
      {label}
    </button>
  );
};

export default Button;