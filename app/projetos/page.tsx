export default function Projetos() {
  const projetos = [
    {
      id: 1,
      titulo: "Calculadora Simples",
      descricao:
        "Uma calculadora simples com adição, subtração, multiplicação e divisão.",
    },
    {
      id: 2,
      titulo: "CRUD de Produtos",
      descricao: "CRUD de produtos",
    },
    {
      id: 3,
      titulo: "Projeto Aplicativo Biblioteca",
      descricao: "Projeto de desenvolvimento de aplicativo para biblioteca",
    },
  ];

  return (
    <section
      id="projetos"
      className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-8 py-20"
    >
      <div className="max-w-6xl w-full">
        <h2 className="text-5xl font-bold text-center mb-12">
          Meus Projetos
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projetos.map((projeto) => (
            <div
              key={projeto.id}
              className="bg-slate-800 p-6 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300"
            >
              <h3 className="text-2xl font-semibold mb-4">
                {projeto.titulo}
              </h3>

              <p className="text-gray-300">
                {projeto.descricao}
              </p>

              <button className="mt-6 px-4 py-2 bg-cyan-500 text-white rounded hover:bg-cyan-600 transition-colors duration-300">
                Ver Projeto
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}