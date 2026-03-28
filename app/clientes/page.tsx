"use client";

import { Title } from "@/components/atoms/Title";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Users, Plus } from "lucide-react";

interface Cliente {
  id: number;
  nome: string;
  telefone: string;
  cpf: string;
}

export default function ClientesPage() {
  const [clientes, setClientes] = useState<Cliente[]>([]);

  useEffect(() => {
    const clientesSalvos = JSON.parse(localStorage.getItem("clientes") || "[]");
    setClientes(clientesSalvos);
  }, []);

  return (
    <div className="p-10 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <Title>Clientes Cadastrados</Title>
        <Link 
          href="/clientes/criar"
          className="flex items-center gap-2 bg-[#4e3e9e] text-white font-semibold py-2 px-6 rounded-xl shadow-sm hover:bg-[#3d307a] hover:shadow-md transition-all"
        >
          <Plus size={20} />
          Novo Cliente
        </Link>
      </div>
      
      <div className="flex flex-col gap-4 w-full">
        {clientes.length > 0 ? (
          clientes.map((cliente) => (
            <div key={cliente.id} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex justify-between items-center hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4">
                <div className="bg-[#4e3e9e]/10 p-3 rounded-full text-[#4e3e9e]">
                  <Users size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800 m-0">{cliente.nome}</h2>
                  <p className="text-sm text-gray-500 mt-1">Telefone: {cliente.telefone || "Não informado"} | CPF: {cliente.cpf || "Não informado"}</p>
                </div>
              </div>
              <Link href={`/clientes/${cliente.id}`} className="px-4 py-2 text-[#4e3e9e] font-semibold bg-[#4e3e9e]/10 rounded-lg hover:bg-[#4e3e9e]/20 transition-colors">
                Editar
              </Link>
            </div>
          ))
        ) : (
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-10 text-center flex flex-col items-center justify-center">
            <Users size={48} className="text-gray-300 mb-4" />
            <p className="text-gray-500 font-medium text-lg">Nenhum cliente cadastrado ainda.</p>
            <p className="text-gray-400 text-sm mt-1">Clique no botão acima para adicionar o seu primeiro cliente.</p>
          </div>
        )}
      </div>
    </div>
  );
}