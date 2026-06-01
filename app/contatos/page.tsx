import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contatos() {
  return (
    <section
      id="contato"
      className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-8 py-20"
    >
      <div className="text-center max-w-2xl">
        <h2 className="text-5xl font-bold mb-4">
          Contato
        </h2>

        <p className="text-gray-300 mb-10">
          Vamos conversar sobre tecnologia, projetos e oportunidades.
        </p>

        <div className="flex flex-col gap-6 p-10">
          <a
            href="https://linkedin.com/in/seu-perfil"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 px-8 py-4 rounded-lg shadow-lg transition duration-300"
          >
            <FaLinkedin />
            LinkedIn
          </a>

          <a
            href="https://github.com/seu-usuario"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 px-8 py-4 rounded-lg shadow-lg transition duration-300"
          >
            <FaGithub />
            GitHub
          </a>

          <a
            href="mailto:seuemail@email.com"
            className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 px-8 py-4 rounded-lg shadow-lg transition duration-300"
          >
            <FaEnvelope />
            E-mail
          </a>
        </div>
      </div>
    </section>
  );
}