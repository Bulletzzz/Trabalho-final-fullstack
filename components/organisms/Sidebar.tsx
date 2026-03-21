import Link from "next/link";
import Image from "next/image";
import { Home, Bus, User, Map, CircleUserRound } from "lucide-react";

export function Sidebar() {
  return (
    <div className="w-50 bg-[#f7f7f7] h-screen fixed left-0 top-0 flex flex-col shadow-md">
      <div className="p-2 w-full">
        <Image 
          src="/imgs/BussCall.jpg" 
          alt="Logo BusCall" 
          width={200} 
          height={100} 
          className="w-full h-auto object-contain mix-blend-multiply"
          priority
        />
      </div>

      <div className="my-5 w-full">
        <Link href="/home" className="h-25 w-full flex justify-center items-center flex-col text-[15px] no-underline text-[#4e3e9e] hover:bg-gray-200 transition-colors">
          <Home size={50} />
          <h1 className="font-bold mt-2 text-base m-0">Home</h1>
        </Link>
      </div>

      <div className="mb-5 w-full">
        <Link href="/onibus" className="h-25 w-full flex justify-center items-center flex-col text-[15px] no-underline text-[#4e3e9e] hover:bg-gray-200 transition-colors">
          <Bus size={50} />
          <h1 className="font-bold mt-2 text-base m-0">Frota</h1>
        </Link>
      </div>

      <div className="mb-5 w-full">
        <Link href="/clientes" className="h-25 w-full flex justify-center items-center flex-col text-[15px] no-underline text-[#4e3e9e] hover:bg-gray-200 transition-colors">
          <User size={50} />
          <h1 className="font-bold mt-2 text-base m-0">Clientes</h1>
        </Link>
      </div>

      <div className="mb-5 w-full">
        <Link href="/viagem" className="h-25 w-full flex justify-center items-center flex-col text-[15px] no-underline text-[#4e3e9e] hover:bg-gray-200 transition-colors">
          <Map size={50} />
          <h1 className="font-bold mt-2 text-base m-0">Viagem</h1>
        </Link>
      </div>

      <div className="flex flex-col w-full h-50 mt-auto">
        <div className="w-full">
          <Link href="/perfil" className="h-25 w-full flex justify-center items-center flex-col text-[15px] no-underline text-[#4e3e9e] hover:bg-gray-200 transition-colors">
            <CircleUserRound size={50} />
            <h1 className="font-bold mt-2 text-base m-0">Perfil</h1>
          </Link>
        </div>

        <Link href="/login" className="h-25 w-full flex justify-center items-center flex-col text-[15px] no-underline text-[#4e3e9e] hover:bg-gray-200 transition-colors">
          <h1 className="font-bold text-base m-0">Sair</h1>
        </Link>
      </div>
    </div>
  );
}