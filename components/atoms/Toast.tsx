import { CheckCircle, XCircle } from "lucide-react";
import { useEffect } from "react";

interface ToastProps {
  message: string;
  type?: "success" | "error";
  onClose: () => void;
}

export function Toast({ message, type = "success", onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => onClose(), 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed bottom-5 right-5 flex items-center gap-3 px-6 py-4 rounded-xl shadow-xl text-white transform transition-all duration-300 ${type === "success" ? "bg-[#2f265f]" : "bg-red-500"}`}>
      {type === "success" ? <CheckCircle size={24} /> : <XCircle size={24} />}
      <span className="font-semibold">{message}</span>
    </div>
  );
}