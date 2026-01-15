const ColoredUppercaseText = ({ text, color }) => {
  return (
    <p style={{ color: color }}>
      {text.toUpperCase()}
    </p>
  );
};

export default ColoredUppercaseText;