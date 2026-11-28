import React from 'react';
import { projeto } from '../data';
import Page from '../components/Page';

export default function Privacidade() {
  return (
    <Page
      eyebrow="Lei Geral de Proteção de Dados"
      title="Termos de privacidade (LGPD)"
      intro="Como o De ponto em ponto trata os dados das pessoas que visitam o site e das que compartilham suas histórias, de acordo com a Lei nº 13.709/2018."
    >
      <div className="container narrow prose bottom-space">
        <h2>1. Quem é responsável</h2>
        <p>O site é um projeto acadêmico da disciplina {projeto.disciplina}, do {projeto.instituicao}. A equipe do projeto responde pelo tratamento dos dados e pode ser contatada pelo e-mail <a href={'mailto:' + projeto.email}>{projeto.email}</a>.</p>

        <h2>2. Dados de quem visita o site</h2>
        <p>O site não tem cadastro, formulário, cookies de publicidade nem ferramentas de rastreamento. As opções de leitura (tamanho do texto, contraste e redução de movimento) ficam salvas apenas no seu navegador, por meio do armazenamento local, e não são enviadas para nós.</p>

        <h2>3. Dados de quem participa</h2>
        <p>Nomes, fotos, vozes e relatos de bordadeiras, rendeiras e outros participantes só são publicados com consentimento livre, informado e específico, como pede o art. 7º, inciso I, da LGPD. O consentimento diz exatamente o que será publicado e onde.</p>
        <p>Não publicamos endereços, telefones, documentos ou outros dados pessoais. A localização aparece apenas em nível de município.</p>

        <h2>4. Para que usamos os dados</h2>
        <p>Os dados servem apenas para documentar e divulgar os saberes manuais de Sergipe neste projeto. Eles não são vendidos, nem compartilhados com terceiros para fins comerciais.</p>

        <h2>5. Seus direitos</h2>
        <p>Pelo art. 18 da LGPD, você pode, a qualquer momento:</p>
        <ul>
          <li>confirmar se tratamos dados seus e ter acesso a eles;</li>
          <li>corrigir dados incompletos, inexatos ou desatualizados;</li>
          <li>pedir a anonimização, o bloqueio ou a eliminação de dados;</li>
          <li>saber com quem os dados foram compartilhados;</li>
          <li>revogar o consentimento e pedir a retirada do seu conteúdo do site.</li>
        </ul>
        <p>Para exercer esses direitos, escreva para <a href={'mailto:' + projeto.email}>{projeto.email}</a>.</p>

        <h2>6. Por quanto tempo guardamos</h2>
        <p>Os materiais ficam guardados enquanto durar o projeto ou até que a pessoa peça a retirada, o que acontecer primeiro.</p>

        <h2>7. Mudanças nestes termos</h2>
        <p>Se estes termos mudarem, a nova versão será publicada nesta página.</p>

        <p className="note">Estes termos descrevem o funcionamento de um protótipo acadêmico e não substituem uma revisão jurídica.</p>
      </div>
    </Page>
  );
}
