"use client";

import { Title } from "@/components/atoms/Title";
import { useState } from "react";
import { Check, Lock } from "lucide-react";

export default function ViagemPage() {
  const [openEspera, setOpenEspera] = useState(false);
  const [openOnibus, setOpenOnibus] = useState<number | null>(null);

  const filaEspera = [
    { id: 1, nome: "João Silva" },
    { id: 2, nome: "Lucas Mendes" }
  ];

  const todosOnibus = [
    { id: 1, numero: "101", placa: "ABC1234" },
    { id: 2, numero: "205", placa: "XYZ9876" }
  ];

  const viagens = [
    {
      id: 1,
      numero: "101",
      placa: "ABC1234",
      capacidade: 40,
      clientes: [
        { id: 3, nome: "Maria Oliveira", onibusId: 1 }
      ]
    }
  ];

  const toggleOnibus = (id: number) => {
    setOpenOnibus(openOnibus === id ? null : id);
  };

  return (
    <div className="p-10">
      <Title>10 de Março de 2026</Title>

      <form className="mt-8">
        <button type="button" className="flex items-center justify-center gap-2 bg-[#4e3e9e] text-white font-bold py-3 px-4 rounded mb-5 hover:bg-indigo-700 transition-colors w-64">
          <Check size={20} />
          Salvar Todas as Alterações
        </button>

        <div className="border border-[#ff9800] bg-[#fff8e1] rounded-lg mb-5">
          <div 
            className="p-3 cursor-pointer"
            onClick={() => setOpenEspera(!openEspera)}
          >
            <h2 className="text-2xl font-bold m-0">Aguardando Ônibus</h2>
            <p className="m-0"><strong>Total:</strong> {filaEspera.length} passageiros aguardando (Clique para expandir)</p>
          </div>
          
          {openEspera && (
            <div className="p-3 border-t border-[#ff9800]">
              <ul className="list-none p-0 m-0">
                {filaEspera.map(v => (
                  <li key={v.id} className="mb-2">
                    <strong>Cliente:</strong> {v.nome}
                    <select className="ml-2 p-1 border rounded bg-white">
                      <option value="">-- Manter na Espera --</option>
                      {todosOnibus.map(o => (
                        <option key={o.id} value={o.id}>{o.numero} - {o.placa}</option>
                      ))}
                    </select>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {viagens.map((dados) => {
          const isLotado = dados.capacidade < dados.clientes.length;
          const headerClass = isLotado 
            ? "border-2 border-[#e77272] bg-[#ffe1e1]" 
            : "border border-[#2f265f] bg-[#c5beeb]";

          return (
            <div key={dados.id} className="border border-gray-300 rounded-lg mb-5">
              <div 
                className={`p-3 rounded-lg cursor-pointer ${headerClass}`}
                onClick={() => toggleOnibus(dados.id)}
              >
                <h2 className="text-2xl font-bold m-0">{dados.numero}</h2>
                <p className="m-0">{dados.placa}</p>
                <p className="m-0 text-[#2b2552]"><strong>Lotação:</strong> {dados.clientes.length} / {dados.capacidade}</p>
              </div>

              {openOnibus === dados.id && (
                <div className="p-3">
                  <ul className="list-none p-0 m-0">
                    {dados.clientes.map(v => (
                      <li key={v.id} className="mb-2">
                        <strong>Cliente:</strong> {v.nome}
                        <select className="ml-2 p-1 border rounded bg-white" defaultValue={v.onibusId}>
                          <option value="">-- Remover do Ônibus (Fila) --</option>
                          {todosOnibus.map(o => (
                            <option key={o.id} value={o.id}>{o.numero} - {o.placa}</option>
                          ))}
                        </select>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </form>

      <button type="button" className="flex items-center justify-center gap-2 border border-[#2f265f] bg-white text-[#2f265f] font-bold py-3 px-4 rounded mt-3 hover:bg-[#2f265f] hover:text-white transition-colors w-64">
        <Lock size={20} />
        Confirmar viagem
      </button>
    </div>
  );
}