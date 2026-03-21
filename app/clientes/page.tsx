import { Title } from "@/components/atoms/Title";
import { LinkButton } from "@/components/atoms/LinkButton";
import Link from "next/link";

export default function ClientesPage() {
  const clientesMock = [
    { id: 1, nome: "João Silva" },
    { id: 2, nome: "Maria Oliveira" },
    { id: 3, nome: "Carlos Santos" }
  ];

  return (
    <div className="p-10">
      <LinkButton href="/home" variant="secondary">Voltar</LinkButton>
      
      <div className="mt-8">
        <Title>Clientes que já existem</Title>
        
        <div className="flex flex-col gap-4 mb-8 w-full max-w-2xl">
          {clientesMock.map((cliente) => (
            <div key={cliente.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex justify-between items-center">
              <h2 className="text-xl font-semibold m-0">{cliente.nome}</h2>
              <Link href={`/clientes/${cliente.id}`} className="text-blue-600 font-bold hover:underline">
                Editar
              </Link>
            </div>
          ))}
        </div>

        <LinkButton href="/clientes/criar">Criar novo cliente</LinkButton>
      </div>
    </div>
  );
}