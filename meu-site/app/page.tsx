import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Landing() {
  return (
    <div className="min-h-screen w-full bg-white text-gray-900">
      <section className="w-full py-24 flex flex-col items-center text-center px-6">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl font-bold max-w-2xl">
          Seu Site Profissional com Design Moderno
        </motion.h1>
        <p className="text-lg mt-4 max-w-xl text-gray-600">
          Criado com foco em performance, estética e conversão — tudo em um layout elegante e responsivo.
        </p>
        <Button className="mt-8 rounded-2xl px-6 py-6 text-lg">Começar Projeto</Button>
      </section>

      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center mb-12">Serviços</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {["Landing Pages", "Desenvolvimento Web", "Aplicativos Mobile"].map((srv) => (
            <Card key={srv} className="rounded-2xl shadow-md">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">{srv}</h3>
                <p className="text-gray-600">
                  Soluções modernas, profissionais e pensadas para impulsionar seu negócio.
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-50">
        <h2 className="text-3xl font-semibold text-center mb-12">Portfólio</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="rounded-2xl shadow-md h-48"></Card>
          ))}
        </div>
      </section>

      <section className="py-20 px-6 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-6">Entre em Contato</h2>
        <p className="text-gray-600 mb-6 max-w-xl mx-auto">
          Vamos criar algo incrível juntos! Fale comigo e conte sobre sua ideia.
        </p>
        <Button className="rounded-2xl px-6 py-6 text-lg">Enviar Mensagem</Button>
      </section>
    </div>
  );
}
