import Link from "next/link";
import { ReactNode } from "react";

interface LinkButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}

export function LinkButton({ href, children, variant = "primary" }: LinkButtonProps) {
  const baseClass = "flex justify-center items-center w-[200px] h-[80px] rounded-[20px] text-[24px] font-bold border-2 transition-colors text-center no-underline m-2";
  
  const variants = {
    primary: "bg-black text-white border-[#580000] hover:bg-gray-800",
    secondary: "bg-gray-200 text-black border-gray-400 hover:bg-gray-300"
  };

  return (
    <Link href={href} className={`${baseClass} ${variants[variant]}`}>
      {children}
    </Link>
  );
}