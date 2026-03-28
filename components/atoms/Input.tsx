import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, ...props }, ref) => {
    return (
      <div className="mb-4">
        <label className="block mb-1 font-semibold">{label}:</label>
        <input
          ref={ref}
          className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:border-[#4e3e9e]"
          {...props}
        />
        {error && <span className="text-red-500 text-sm">{error}</span>}
      </div>
    );
  }
);
Input.displayName = "Input";