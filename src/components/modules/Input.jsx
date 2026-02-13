const Input = ({ label, placeholder, name, type, white }) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      <label>
        {label.split("*")}
        <span className="text-[var(--danger)]">
          {label.includes("*") && "*"}
        </span>
      </label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className={`${white && "bg-white"} border border-[var(--border)] rounded w-full py-1 px-2 placeholder:text-sm focus:outline-none focus:bg-[var(--light_them)]`}
      />
    </div>
  );
};

export default Input;
