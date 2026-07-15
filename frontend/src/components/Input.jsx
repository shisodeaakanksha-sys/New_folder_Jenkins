const Input = ({
  type = "text",
  placeholder,
  value,
  onChange,
  name,
}) => {
  return (
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full rounded-md border border-gray-700 bg-gray-900 px-4 py-3 text-white outline-none focus:border-red-500"
    />
  );
};

export default Input;
