import type { Metadata } from 'next'

// Texto escrito a partir do que o sistema guarda (backend/app/models). Mudou o que é guardado, atualize aqui.
const CONTATO = process.env.NEXT_PUBLIC_CONTACT_EMAIL

export const metadata: Metadata = {
  title: 'Política de privacidade | Nidaris',
  description: 'Quais dados o Nidaris guarda, para que servem e como apagar.',
}

export default function Privacidade() {
  return (
    <main className="texto">
      <a className="logo serifa" href="/">Nidaris</a>
      <h1>Política de privacidade</h1>
      <p>Atualizada em 27 de dezembro de 2026.</p>
      <p>O Nidaris é um projeto pessoal, mantido por Felipe Barbosa, para organizar imóveis, contratos e aluguéis. Esta página diz quais dados ele guarda e o que é feito com eles.</p>

      <h2>O que guardamos</h2>
      <ul>
        <li><b>Da sua conta:</b> nome, e-mail, data de criação, quando você aceitou os termos e a arrumação das páginas. A senha é guardada embaralhada (hash), e ninguém consegue ler a original.</li>
        <li><b>Do que você cadastra:</b> imóveis e endereços, contratos, pagamentos, serviços, notas e os dados dos seus inquilinos: nome, CPF ou CNPJ, e-mail e telefone.</li>
        <li><b>Do acesso:</b> o endereço IP, usado para limitar tentativas de login e de cadastro.</li>
      </ul>

      <h2>Para que usamos</h2>
      <p>Só para o sistema funcionar: mostrar os seus dados para você, proteger a sua conta e, quando a recuperação de senha estiver ligada, enviar o link por e-mail. Não vendemos dados, não mostramos anúncios e não usamos os dados para traçar perfis.</p>

      <h2>Dados dos inquilinos</h2>
      <p>Quem decide cadastrar um inquilino é você. Pela LGPD, você é o controlador desses dados, e o Nidaris os guarda em seu nome, como dizem os <a href="/termos">Termos de Uso</a>. Cadastre só o necessário e avise o inquilino. Se você é inquilino e quer ver, corrigir ou apagar os seus dados, fale primeiro com o proprietário ou a administradora do imóvel.</p>

      <h2>Onde ficam e quem participa</h2>
      <ul>
        <li>O sistema e o banco de dados ficam em um servidor próprio, no Brasil.</li>
        <li>A Cloudflare recebe os acessos e os entrega ao servidor, então os dados passam pela rede dela, que tem servidores em outros países.</li>
        <li>Quando a recuperação de senha estiver ligada, o Resend recebe o seu e-mail para enviar o link.</li>
      </ul>
      <p>Cada conta só enxerga os próprios dados. Quem administra o servidor tem acesso técnico ao banco e só o usa para manter o sistema ou atender a um pedido seu.</p>

      <h2>No seu navegador</h2>
      <p>Guardamos o seu login e as suas preferências de aparência, e um cookie com o seu primeiro nome por até 30 dias. Nada disso serve para rastrear você em outros sites.</p>

      <h2>Por quanto tempo</h2>
      <p>Enquanto a conta existir. Em Configurações você pode excluir a conta, e isso apaga também tudo o que você cadastrou, inclusive os dados dos inquilinos. As cópias de segurança são apagadas depois de cerca de 14 dias.</p>

      <h2>Seus direitos</h2>
      <p>Você pode pedir para ver, corrigir, levar ou apagar os seus dados. {CONTATO
        ? <>Escreva para <a href={`mailto:${CONTATO}`}>{CONTATO}</a>.</>
        : <>Fale com quem administra este Nidaris.</>} Se não resolver, você também pode procurar a Autoridade Nacional de Proteção de Dados (ANPD).</p>
    </main>
  )
}
