const Warning = ({ text, invisible }) => {
  return (
    <div
      className={`${invisible} text-[var(--danger)] border border-[var(--danger)] rounded-xl text-center py-1 bg-red-100`}
    >
      {text}
    </div>
  );
};

export default Warning;
