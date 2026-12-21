export default function Input({
  value,
  onChange,
  type_ = "text",
  required = false,
  placeholder,
  border = true,
  disabled = false,
  className = "",
}) {
  return (
    <input
      disabled={disabled}
      placeholder={placeholder}
      required={required}
      type={type_}
      autoComplete="off"
      value={value}
      onChange={onChange}
      className={className + " input-custom" + (border ? "" : " border-0")}
    />
  );
}
