"use client";

import { Title } from "@/components/atoms/Title";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Bus, Plus } from "lucide-react";

interface Onibus {
  id: number;
  numero: string;
  placa: string;
  capacidade: number;
}

export default function OnibusPage() {
  const [onibus, setOnibus] = useState<Onibus[]>([]);

  useEffect(() => {
    const onibusSalvos = JSON.parse(localStorage.getItem("onibus") || "[]");
    setOnibus(onibusSalvos);
  }, []);

  return (
    <div className="p-10 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <Title>Frota de Ônibus</Title>
        <Link 
          href="/onibus/criar"
          className="flex items-center gap-2 bg-[#4e3e9e] text-white font-semibold py-2 px-6 rounded-xl shadow-sm hover:bg-[#3d307a] hover:shadow-md transition-all"
        >
          <Plus size={20} />
          Novo Ônibus
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {onibus.length > 0 ? (
          onibus.map((bus) => (
            <div key={bus.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="bg-[#4e3e9e]/10 p-4 rounded-xl text-[#4e3e9e]">
                    <Bus size={32} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 m-0">{bus.numero}</h2>
                    <p className="text-sm font-medium text-gray-500 mt-1 uppercase tracking-wider">{bus.placa}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-2">
                <span className="text-gray-600 font-medium">Capacidade: <span className="text-gray-900 font-bold">{bus.capacidade}</span> vagas</span>
                <Link href={`/onibus/${bus.id}`} className="px-4 py-2 text-[#4e3e9e] font-semibold bg-[#4e3e9e]/10 rounded-lg hover:bg-[#4e3e9e]/20 transition-colors">
                  Editar
                </Link>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-1 md:col-span-2 bg-gray-50 border border-gray-200 rounded-xl p-10 text-center flex flex-col items-center justify-center">
            <Bus size={48} className="text-gray-300 mb-4" />
            <p className="text-gray-500 font-medium text-lg">Nenhum ônibus cadastrado na frota.</p>
            <p className="text-gray-400 text-sm mt-1">Clique no botão acima para adicionar o seu primeiro veículo.</p>
          </div>
        )}
      </div>
    </div>
  );
}