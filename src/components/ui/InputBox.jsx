import React from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const InputBox = ({
  label,
  name,
  type = "text",
  value,
  placeholder = " ",
  onChange,
  showToggle = false,
  show = false,
  onToggle,
  disabled = false,
  required = false,
  options = [],
  rows = 3,
  error = "",
}) => {
  return (
    <div className="relative mb-5">
      {/* Input / Select / Textarea */}
      {type === "textarea" ? (
        <textarea
          id={name}
          name={name}
          rows={rows}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          className={`peer w-full p-3 border rounded-lg bg-transparent text-gray-900 placeholder-transparent focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none ${
            error ? "border-red-500" : "border-gray-300"
          }`}
        />
      ) : type === "select" ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          className={`peer w-full p-3 border rounded-lg bg-transparent text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
            error ? "border-red-500" : "border-gray-300"
          }`}
        >
          <option value="" disabled>
            Select...
          </option>
          {options.map((opt, i) => (
            <option key={i} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={showToggle ? (show ? "text" : "password") : type}
          name={name}
          id={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          className={`peer w-full p-3 border rounded-lg bg-transparent text-gray-900 placeholder-transparent focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
            error ? "border-red-500" : "border-gray-300"
          }`}
        />
      )}

      {/* Label */}
      <label
        htmlFor={name}
        className={`absolute left-3 -top-2.5 bg-white px-1 text-sm transition-all ${
          error ? "text-red-600" : "text-gray-600"
        } 
        peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-placeholder-shown:bg-transparent
        peer-focus:-top-2.5 peer-focus:text-blue-600 peer-focus:text-sm peer-focus:bg-white`}
      >
        {label}
      </label>

      {/* Password Toggle */}
      {showToggle && (
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
        >
          {show ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
        </button>
      )}

      {/* Error Message */}
      {error && (
        <p className="text-red-500 text-sm mt-1 font-medium">{error}</p>
      )}
    </div>
  );
};

export default InputBox;
