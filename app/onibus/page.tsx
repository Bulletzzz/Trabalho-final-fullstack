import { Title } from "@/components/atoms/Title";
import { LinkButton } from "@/components/atoms/LinkButton";
import Link from "next/link";

export default function OnibusPage() {
  const onibusMock = [
    { id: 1, numero: "101" },
    { id: 2, numero: "205" },
    { id: 3, numero: "308" }
  ];

  return (
    <div className="p-10">
      <LinkButton href="/home" variant="secondary">Voltar</LinkButton>
      
      <div className="mt-8">
        <Title>Ônibus que já existem</Title>
        
        <div className="flex flex-col gap-4 mb-8 w-full max-w-2xl">
          {onibusMock.map((bus) => (
            <div key={bus.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex justify-between items-center">
              <h2 className="text-xl font-semibold m-0">{bus.numero}</h2>
              <Link href={`/onibus/${bus.id}`} className="text-blue-600 font-bold hover:underline">
                Editar
              </Link>
            </div>
          ))}
        </div>

        <LinkButton href="/onibus/criar">Criar novo ônibus</LinkButton>
      </div>
    </div>
  );
}