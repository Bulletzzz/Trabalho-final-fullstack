"use client";

import { Title } from "@/components/atoms/Title";
import { Input } from "@/components/atoms/Input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";

const clienteSchema = z.object({
  nome: z.string().min(3, "Mínimo de 3 caracteres"),
  telefone: z.string().min(10, "Telefone inválido"),
  cpf: z.string().min(11, "CPF inválido"),
  onibus: z.string().optional()
});

type ClienteForm = z.infer<typeof clienteSchema>;

export default function CriarClientePage() {
  const router = useRouter();
  
  const { register, handleSubmit, formState: { errors } } = useForm<ClienteForm>({
    resolver: zodResolver(clienteSchema)
  });

  const onSubmit = (data: ClienteForm) => {
    const clientesAtuais = JSON.parse(localStorage.getItem("clientes") || "[]");
    const novoCliente = { id: Date.now(), ...data };
    localStorage.setItem("clientes", JSON.stringify([...clientesAtuais, novoCliente]));
    router.push("/clientes");
  };

  return (
    <div className="p-10 max-w-3xl mx-auto">
      <Link href="/clientes" className="flex items-center gap-2 text-gray-500 hover:text-[#4e3e9e] font-medium mb-6 w-fit transition-colors">
        <ArrowLeft size={20} />
        Voltar para a lista
      </Link>
      
      <Title>Criar Novo Cliente</Title>
      
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 bg-white p-8 rounded-xl shadow-sm border border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <Input 
              label="Nome Completo" 
              type="text" 
              {...register("nome")} 
              error={errors.nome?.message}
            />
          </div>
          <Input 
            label="Telefone (WhatsApp)" 
            type="text" 
            {...register("telefone")} 
            error={errors.telefone?.message}
          />
          <Input 
            label="CPF" 
            type="text" 
            {...register("cpf")} 
            error={errors.cpf?.message}
          />
        </div>
        
        <button type="submit" className="flex items-center justify-center gap-2 bg-[#4e3e9e] text-white font-semibold py-3 px-6 rounded-xl mt-8 w-full hover:bg-[#3d307a] hover:shadow-md transition-all">
          <Save size={20} />
          Salvar Cliente
        </button>
      </form>
    </div>
  );
}