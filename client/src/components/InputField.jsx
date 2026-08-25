function InputField({
  type = "text",
  placeholder,
  value,
  onChange,
  icon,
}) {
  return (
    <div className="relative">
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full bg-slate-700 text-white rounded-xl p-3 pr-12 outline-none focus:ring-2 focus:ring-blue-500 transition"
      />

      {icon && (
        <div className="absolute right-4 top-4 text-slate-400">
          {icon}
        </div>
      )}
    </div>
  );
}

export default InputField;