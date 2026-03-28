"use client";

import { Title } from "@/components/atoms/Title";
import { Input } from "@/components/atoms/Input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";

const onibusSchema = z.object({
  numero: z.string().min(1, "Número obrigatório"),
  placa: z.string().min(7, "Placa inválida"),
  capacidade: z.number().min(1, "Capacidade inválida")
});

type OnibusForm = z.infer<typeof onibusSchema>;

export default function CriarOnibusPage() {
  const router = useRouter();
  
  const { register, handleSubmit, formState: { errors } } = useForm<OnibusForm>({
    resolver: zodResolver(onibusSchema)
  });

  const onSubmit = (data: OnibusForm) => {
    const onibusAtuais = JSON.parse(localStorage.getItem("onibus") || "[]");
    const novoOnibus = { id: Date.now(), ...data };
    localStorage.setItem("onibus", JSON.stringify([...onibusAtuais, novoOnibus]));
    router.push("/onibus");
  };

  return (
    <div className="p-10 max-w-3xl mx-auto">
      <Link href="/onibus" className="flex items-center gap-2 text-gray-500 hover:text-[#4e3e9e] font-medium mb-6 w-fit transition-colors">
        <ArrowLeft size={20} />
        Voltar para a frota
      </Link>
      
      <Title>Cadastrar Novo Ônibus</Title>
      
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 bg-white p-8 rounded-xl shadow-sm border border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input 
            label="Identificação (Número/Prefixo)" 
            type="text" 
            {...register("numero")} 
            error={errors.numero?.message}
          />
          <Input 
            label="Placa do Veículo" 
            type="text" 
            {...register("placa")} 
            error={errors.placa?.message}
          />
          <div className="md:col-span-2">
            <Input 
              label="Capacidade Total de Passageiros" 
              type="number" 
              {...register("capacidade", { valueAsNumber: true })} 
              error={errors.capacidade?.message}
            />
          </div>
        </div>
        
        <button type="submit" className="flex items-center justify-center gap-2 bg-[#4e3e9e] text-white font-semibold py-3 px-6 rounded-xl mt-8 w-full hover:bg-[#3d307a] hover:shadow-md transition-all">
          <Save size={20} />
          Salvar Veículo
        </button>
      </form>
    </div>
  );
}