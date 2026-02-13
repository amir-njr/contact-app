const Button = ({ text, handler }) => {
  return (
    <button
      onClick={handler}
      className={`bg-[var(--them)] w-full rounded py-1 text-white font-bold hover:opacity-80 transition-all`}
    >
      {text}
    </button>
  );
};

export default Button;
