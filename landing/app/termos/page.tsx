import type { Metadata } from 'next'

// Mudou o texto? Troque a data aqui e em backend/app/core/terms.py, que guarda qual versão cada conta aceitou.
const CONTATO = process.env.NEXT_PUBLIC_CONTACT_EMAIL

export const metadata: Metadata = {
  title: 'Termos de uso | Nidaris',
  description: 'As regras para usar o Nidaris.',
}

export default function Termos() {
  return (
    <main className="texto">
      <a className="logo serifa" href="/">Nidaris</a>
      <h1>Termos de uso</h1>
      <p>Versão de 27 de dezembro de 2026.</p>
      <p>Ao criar uma conta, você concorda com estas regras. O Nidaris é um projeto pessoal, mantido por Felipe Barbosa.</p>

      <h2>O que o Nidaris faz</h2>
      <p>Ele ajuda a organizar imóveis, clientes, contratos, serviços e aluguéis. Ele não cobra aluguel, não recebe pagamentos e não substitui contador, advogado ou imobiliária. Os cálculos, inclusive os de impostos, são uma estimativa: confira antes de usar.</p>

      <h2>A sua conta</h2>
      <ul>
        <li>Use um e-mail seu e informações verdadeiras.</li>
        <li>Guarde a sua senha. O que for feito com ela é de sua responsabilidade.</li>
        <li>Se achar que alguém entrou na sua conta, troque a senha e avise.</li>
      </ul>

      <h2>Os dados que você cadastra</h2>
      <p>Eles continuam sendo seus. Você nos autoriza a guardar e processar esses dados só para o sistema funcionar para você.</p>
      <p>Ao cadastrar dados de outras pessoas, como inquilinos, você declara que tem um motivo legítimo para isso, como um contrato de aluguel, e que vai respeitar os direitos delas na LGPD. O que fazemos com os dados está na <a href="/privacidade">Política de Privacidade</a>.</p>

      <h2>O que não pode</h2>
      <ul>
        <li>Tentar acessar dados de outra conta ou derrubar o sistema.</li>
        <li>Usar o Nidaris para algo ilegal ou para cadastrar pessoas sem motivo.</li>
        <li>Criar contas em massa ou por programas.</li>
      </ul>
      <p>Uma conta que descumprir essas regras pode ser suspensa ou encerrada.</p>

      <h2>Disponibilidade</h2>
      <p>O Nidaris é gratuito e está em desenvolvimento. Ele pode ficar fora do ar, mudar ou ser encerrado. Fazemos cópias de segurança, mas guarde também a sua: dá para exportar os dados em Excel. Se o serviço for encerrado, avisamos antes para você baixar o que é seu.</p>

      <h2>Responsabilidade</h2>
      <p>Trabalhamos para manter tudo certo e seguro, mas não prometemos que nunca haverá falhas. Nada aqui tira direitos que a lei garante a você.</p>

      <h2>Encerrar a conta</h2>
      <p>Você pode excluir a conta quando quiser, em Configurações. Isso apaga também tudo o que você cadastrou.</p>

      <h2>Mudanças e contato</h2>
      <p>Se estes termos mudarem de forma importante, avisamos dentro do sistema. Vale a lei brasileira. {CONTATO
        ? <>Dúvidas: <a href={`mailto:${CONTATO}`}>{CONTATO}</a>.</>
        : <>Em caso de dúvida, fale com quem administra este Nidaris.</>}</p>
    </main>
  )
}
