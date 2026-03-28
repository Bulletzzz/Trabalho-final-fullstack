"use client";

import { Title } from "@/components/atoms/Title";
import { useState, useEffect } from "react";
import { Check, Lock, ChevronDown, ChevronUp } from "lucide-react";
import { Toast } from "@/components/atoms/Toast";

interface Cliente {
  id: number;
  nome: string;
  telefone: string;
  onibus?: string;
}

interface Onibus {
  id: number;
  numero: string;
  placa: string;
  capacidade: number;
}

export default function ViagemPage() {
  const [openEspera, setOpenEspera] = useState(false);
  const [openOnibus, setOpenOnibus] = useState<number | null>(null);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [todosOnibus, setTodosOnibus] = useState<Onibus[]>([]);
  const [enviando, setEnviando] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  useEffect(() => {
    const clientesSalvos = JSON.parse(localStorage.getItem("clientes") || "[]");
    const onibusSalvos = JSON.parse(localStorage.getItem("onibus") || "[]");
    setClientes(clientesSalvos);
    setTodosOnibus(onibusSalvos);
  }, []);

  const toggleOnibus = (id: number) => {
    setOpenOnibus(openOnibus === id ? null : id);
  };

  const handleMudarOnibus = (clienteId: number, novoOnibusId: string) => {
    setClientes(clientes.map(c => 
      c.id === clienteId ? { ...c, onibus: novoOnibusId } : c
    ));
  };

  const salvarAlteracoes = () => {
    localStorage.setItem("clientes", JSON.stringify(clientes));
    setToast({ message: "Alterações salvas com sucesso!", type: "success" });
  };

  const confirmarViagem = async () => {
    setEnviando(true);
    let enviados = 0;

    for (const onibus of viagens) {
      for (const cliente of onibus.clientesAlocados) {
        if (cliente.telefone) {
          try {
            const numeroLimpo = cliente.telefone.replace(/\D/g, '');
            await fetch("/api/whatsapp", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                telefone: `55${numeroLimpo}`,
                nome: cliente.nome,
              }),
            });
            enviados++;
          } catch (error) {
            console.error(error);
          }
        }
      }
    }

    setEnviando(false);
    setToast({ message: `Viagem confirmada! ${enviados} mensagens enviadas.`, type: "success" });
  };

  const filaEspera = clientes.filter((c) => !c.onibus);

  const viagens = todosOnibus.map((bus) => ({
    ...bus,
    clientesAlocados: clientes.filter((c) => c.onibus === bus.id.toString())
  })).filter((bus) => bus.clientesAlocados.length > 0);

  return (
    <div className="p-10 max-w-5xl mx-auto">
      <Title>Gestão de Viagens - 10 de Março</Title>

      <div className="flex gap-4 mb-8">
        <button 
          type="button" 
          onClick={salvarAlteracoes}
          className="flex items-center justify-center gap-2 bg-[#4e3e9e] text-white font-semibold py-3 px-6 rounded-xl shadow-sm hover:bg-[#3d307a] hover:shadow-md transition-all w-auto"
        >
          <Check size={20} />
          Salvar Alterações
        </button>

        <button 
          type="button" 
          onClick={confirmarViagem}
          disabled={enviando}
          className="flex items-center justify-center gap-2 border-2 border-[#4e3e9e] bg-white text-[#4e3e9e] font-semibold py-3 px-6 rounded-xl shadow-sm hover:bg-[#4e3e9e] hover:text-white transition-all w-auto disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Lock size={20} />
          {enviando ? "Enviando..." : "Confirmar Viagem"}
        </button>
      </div>

      <div className="flex flex-col gap-6">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div 
            className="p-5 flex justify-between items-center cursor-pointer hover:bg-gray-50 transition-colors"
            onClick={() => setOpenEspera(!openEspera)}
          >
            <div>
              <h2 className="text-xl font-bold text-gray-800 m-0">Aguardando Ônibus</h2>
              <p className="text-sm text-gray-500 mt-1">
                {filaEspera.length} passageiros na fila de espera
              </p>
            </div>
            {openEspera ? <ChevronUp className="text-gray-400" /> : <ChevronDown className="text-gray-400" />}
          </div>
          
          {openEspera && (
            <div className="p-5 border-t border-gray-100 bg-gray-50">
              {filaEspera.length === 0 ? (
                <p className="text-gray-500 text-sm">Nenhum passageiro na fila.</p>
              ) : (
                <div className="flex flex-col gap-3">
                  {filaEspera.map(v => (
                    <div key={v.id} className="flex items-center justify-between bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
                      <span className="font-medium text-gray-700">{v.nome}</span>
                      <select 
                        className="p-2 border border-gray-300 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#4e3e9e] min-w-[200px]"
                        value={v.onibus || ""}
                        onChange={(e) => handleMudarOnibus(v.id, e.target.value)}
                      >
                        <option value="">Mantido na Espera</option>
                        {todosOnibus.map(o => (
                          <option key={o.id} value={o.id.toString()}>{o.numero} - {o.placa}</option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {viagens.map((dados) => {
          const isLotado = dados.capacidade < dados.clientesAlocados.length;
          const borderColor = isLotado ? "border-red-300" : "border-[#4e3e9e]/30";
          const bgColor = isLotado ? "bg-red-50" : "bg-white";
          
          return (
            <div key={dados.id} className={`border ${borderColor} ${bgColor} rounded-xl shadow-sm overflow-hidden transition-all`}>
              <div 
                className="p-5 flex justify-between items-center cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => toggleOnibus(dados.id)}
              >
                <div>
                  <h2 className="text-xl font-bold text-gray-800 m-0">Ônibus {dados.numero}</h2>
                  <p className="text-sm text-gray-500 mt-1">Placa: {dados.placa}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className={`px-3 py-1 rounded-full text-sm font-semibold ${isLotado ? "bg-red-100 text-red-700" : "bg-[#4e3e9e]/10 text-[#4e3e9e]"}`}>
                    Lotação: {dados.clientesAlocados.length} / {dados.capacidade}
                  </div>
                  {openOnibus === dados.id ? <ChevronUp className="text-gray-400" /> : <ChevronDown className="text-gray-400" />}
                </div>
              </div>

              {openOnibus === dados.id && (
                <div className="p-5 border-t border-gray-100 bg-gray-50/50">
                  <div className="flex flex-col gap-3">
                    {dados.clientesAlocados.map(v => (
                      <div key={v.id} className="flex items-center justify-between bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
                        <span className="font-medium text-gray-700">{v.nome}</span>
                        <select 
                          className="p-2 border border-gray-300 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#4e3e9e] min-w-[200px]" 
                          value={v.onibus || ""}
                          onChange={(e) => handleMudarOnibus(v.id, e.target.value)}
                        >
                          <option value="">Remover (Voltar pra Fila)</option>
                          {todosOnibus.map(o => (
                            <option key={o.id} value={o.id.toString()}>{o.numero} - {o.placa}</option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  );
}