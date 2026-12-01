import React from 'react';
import { projeto } from '../data';
import Page from '../components/Page';

export default function Privacidade() {
  return (
    <Page
      eyebrow="Lei Geral de Proteção de Dados"
      title="Termos de privacidade (LGPD)"
      intro="Entenda como o site usa as preferências de leitura e o que acontece quando você envia uma contribuição à equipe."
    >
      <div className="container narrow prose bottom-space">
        <h2>1. Quem é responsável</h2>
        <p>O site é um projeto acadêmico de estudantes do {projeto.instituicao}. A equipe do De ponto em ponto recebe e avalia as contribuições para o acervo.</p>

        <h2>2. Dados de quem visita o site</h2>
        <p>O site é um acervo de consulta, sem cadastro ou formulário próprio. As opções de leitura, como tamanho do texto, contraste e redução de movimento, ficam salvas no seu navegador. Você pode apagá-las limpando os dados do site. Quando você abre uma referência externa ou usa o Gmail para escrever à equipe, o serviço acessado tem seu próprio aviso de privacidade.</p>

        <h2>3. Dados de quem participa</h2>
        <p>Quando você envia uma contribuição por e-mail, a equipe recebe seu endereço, sua mensagem e os anexos que você escolheu compartilhar. O endereço do remetente é usado para responder à contribuição.</p>
        <p>Antes de incluir uma contribuição no acervo público, a equipe combina com a pessoa quais fotos, trechos de relatos ou gravações poderão aparecer e qual nome deve constar no crédito. As fichas indicam apenas o estado ou o município, quando pertinente. Endereços residenciais, telefones pessoais e documentos ficam fora das fichas.</p>

        <h2>4. Para que usamos os dados</h2>
        <p>O acervo documenta e divulga bordados, rendas, crochês e outros fazeres manuais em Sergipe. A equipe usa as informações recebidas para responder às mensagens, avaliar contribuições e publicar somente o material autorizado. Se quiser rever o crédito, corrigir um relato ou retirar uma contribuição, fale com a equipe pelo endereço abaixo.</p>

        <h2>5. Seus direitos</h2>
        <p>O art. 18 da <a href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm">Lei Geral de Proteção de Dados</a> prevê, entre outros, os direitos de:</p>
        <ul>
          <li>confirmar se tratamos dados seus e ter acesso a eles;</li>
          <li>corrigir dados incompletos, inexatos ou desatualizados;</li>
          <li>pedir a anonimização, o bloqueio ou a eliminação de dados, quando aplicável;</li>
          <li>saber com quem os dados foram compartilhados;</li>
          <li>revogar o consentimento e pedir a retirada do seu conteúdo do site.</li>
        </ul>
        <p>
          Para exercer esses direitos, escreva para{' '}
          <a className="email-address" href={projeto.gmailUrl} target="_blank" rel="noopener noreferrer">{projeto.email}</a>.
        </p>

        <h2>6. Por quanto tempo guardamos</h2>
        <p>Os dados são mantidos pelo tempo necessário às finalidades descritas neste aviso, observadas as hipóteses de conservação previstas na LGPD.</p>

        <h2>7. Mudanças nestes termos</h2>
        <p>Se estes termos mudarem, a nova versão será publicada nesta página.</p>

      </div>
    </Page>
  );
}
