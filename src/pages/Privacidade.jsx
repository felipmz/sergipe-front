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
        <p>As opções de leitura, como tamanho do texto, contraste e redução de movimento, ficam salvas no seu navegador. Você pode apagar essas preferências limpando os dados do site no navegador. As referências externas abrem páginas regidas por seus próprios avisos de privacidade.</p>

        <h2>3. Dados de quem participa</h2>
        <p>Quando você escreve à equipe, ela recebe seu endereço de e-mail e os dados que você decidir incluir na mensagem e nos anexos. Antes de publicar nomes, fotos, áudios ou relatos, a equipe solicita autorização específica para a publicação no site.</p>
        <p>Nas fichas do acervo, as referências de localização são apresentadas em nível de município. Ao contribuir, envie apenas os dados necessários para a equipe compreender seu relato e responder.</p>

        <h2>4. Para que usamos os dados</h2>
        <p>A equipe usa as informações recebidas para responder às mensagens, avaliar contribuições e, quando autorizado, divulgar os materiais no acervo público do projeto.</p>

        <h2>5. Seus direitos</h2>
        <p>O art. 18 da <a href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm">Lei Geral de Proteção de Dados</a> prevê, entre outros, os direitos de:</p>
        <ul>
          <li>confirmar se tratamos dados seus e ter acesso a eles;</li>
          <li>corrigir dados incompletos, inexatos ou desatualizados;</li>
          <li>pedir a anonimização, o bloqueio ou a eliminação de dados, quando aplicável;</li>
          <li>saber com quem os dados foram compartilhados;</li>
          <li>revogar o consentimento e pedir a retirada do seu conteúdo do site.</li>
        </ul>
        {projeto.email ? <p>Para exercer esses direitos, escreva para <a href={'mailto:' + projeto.email}>{projeto.email}</a>.</p>
          : <p>O canal para essas solicitações será divulgado após confirmação do e-mail da equipe.</p>}

        <h2>6. Por quanto tempo guardamos</h2>
        <p>Os dados são mantidos pelo tempo necessário às finalidades descritas neste aviso, observadas as hipóteses de conservação previstas na LGPD.</p>

        <h2>7. Mudanças nestes termos</h2>
        <p>Se estes termos mudarem, a nova versão será publicada nesta página.</p>

      </div>
    </Page>
  );
}
