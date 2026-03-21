import { Title } from "@/components/atoms/Title";
import { LinkButton } from "@/components/atoms/LinkButton";
import { Input } from "@/components/atoms/Input";

export default function CriarOnibusPage() {
  return (
    <div className="p-10">
      <LinkButton href="/onibus" variant="secondary">Voltar</LinkButton>
      
      <div className="mt-8">
        <Title>Criar onibus</Title>
        
        <form className="max-w-md bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <Input label="Numero" name="numero" type="text" />
          <Input label="Placa" name="placa" type="text" />
          <Input label="Capacidade" name="capacidade" type="text" />

          <button type="button" className="bg-[#4e3e9e] text-white font-bold py-2 px-4 rounded mt-4 w-full hover:bg-indigo-700 transition-colors">
            Salvar Onibus
          </button>
        </form>
      </div>
    </div>
  );
}