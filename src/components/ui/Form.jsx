import React from "react";

const Form = ({ fields, onSubmit, buttonLabel = "Submit", disabled }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (disabled) return;
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    onSubmit(data);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-8 rounded-lg shadow-xl border border-gray-100 transition-all duration-300"
    >
      {fields.map((field, index) => (
        <div key={index} className="relative mb-6">
          {field.type === "textarea" ? (
            <textarea
              id={field.name}
              name={field.name}
              placeholder=" "
              defaultValue={field.defaultValue || ""}
              rows={field.rows || 3}
              disabled={disabled}
              required={field.required}
              className="peer w-full p-3 border border-gray-300 rounded-lg bg-transparent text-gray-900 placeholder-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 disabled:bg-gray-100"
            />
          ) : field.type === "select" ? (
            <select
              id={field.name}
              name={field.name}
              defaultValue={field.defaultValue || ""}
              disabled={disabled}
              required={field.required}
              className="peer w-full p-3 border border-gray-300 rounded-lg bg-transparent text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 disabled:bg-gray-100"
            >
              <option value="" disabled>
                Select...
              </option>
              {field.options?.map((option, i) => (
                <option key={i} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          ) : (
            <input
              type={field.type}
              id={field.name}
              name={field.name}
              placeholder=" "
              defaultValue={field.defaultValue || ""}
              accept={field.accept || ""}
              disabled={disabled}
              required={field.required}
              className="peer w-full p-3 border border-gray-300 rounded-lg bg-transparent text-gray-900 placeholder-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 disabled:bg-gray-100"
            />
          )}

          <label
            htmlFor={field.name}
            className="absolute left-3 -top-2.5 bg-white px-1 text-gray-600 text-sm font-medium transition-all duration-200
            peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-placeholder-shown:bg-transparent
            peer-focus:-top-2.5 peer-focus:text-blue-600 peer-focus:text-sm peer-focus:bg-white"
          >
            {field.label}
          </label>
        </div>
      ))}

      <button
        type="submit"
        disabled={disabled}
        className={`relative w-full py-3 cursor-pointer hover:bg-gray-600 mt-4 rounded-lg text-white font-medium tracking-wide transition-all duration-300 shadow-md ${
          disabled ? "bg-gray-400 cursor-not-allowed" : "bg-black"
        }`}
      >
        {disabled ? (
          <div className="flex items-center justify-center gap-2">
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Processing...</span>
          </div>
        ) : (
          buttonLabel
        )}
      </button>
    </form>
  );
};

export default Form;
