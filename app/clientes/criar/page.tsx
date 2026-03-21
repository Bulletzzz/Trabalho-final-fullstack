import { Title } from "@/components/atoms/Title";
import { LinkButton } from "@/components/atoms/LinkButton";
import { Input } from "@/components/atoms/Input";

export default function CriarClientePage() {
  return (
    <div className="p-10">
      <LinkButton href="/clientes" variant="secondary">Voltar</LinkButton>
      
      <div className="mt-8">
        <Title>Criar cliente</Title>
        
        <form className="max-w-md bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <Input label="Nome" name="nome" type="text" />
          <Input label="Telefone" name="telefone" type="text" />
          <Input label="CPF" name="cpf" type="text" />
          
          <div className="mb-4">
            <label className="block mb-1 font-semibold">Ônibus:</label>
            <select className="w-full p-2 border border-gray-300 rounded bg-white focus:outline-none focus:border-[#4e3e9e]">
              <option value="">Nenhum</option>
              <option value="1">101 - ABC1234</option>
              <option value="2">205 - XYZ9876</option>
            </select>
          </div>

          <button type="button" className="bg-[#4e3e9e] text-white font-bold py-2 px-4 rounded mt-4 w-full hover:bg-indigo-700 transition-colors">
            Salvar Cliente
          </button>
        </form>
      </div>
    </div>
  );
}