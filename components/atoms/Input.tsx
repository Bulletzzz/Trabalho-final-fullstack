import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function Input({ label, ...props }: InputProps) {
  return (
    <div className="mb-4">
      <label className="block mb-1 font-semibold">{label}:</label>
      <input
        className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:border-[#4e3e9e]"
        {...props}
      />
    </div>
  );
}