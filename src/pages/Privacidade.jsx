import React from 'react';
import Page from '../components/Page';

export default function Privacidade() {
  return (
    <Page
      eyebrow="Transparência"
      title="Privacidade e sigilo"
      intro="O cuidado com as pessoas faz parte da própria documentação."
    >
      <div className="container narrow prose bottom-space">
        <h2>Dados pessoais</h2>
        <p>Esta demonstração não oferece cadastro público, não solicita dados de visitantes e não utiliza rastreadores publicitários. Preferências de leitura são guardadas apenas no navegador por meio de armazenamento local.</p>
        <h2>Consentimento e publicação</h2>
        <p>Fotografias, áudios, entrevistas, nomes e informações identificáveis devem passar por consentimento específico e revisão antes de publicação. Dados pessoais não são publicados por padrão.</p>
        <h2>Localização e conhecimentos reservados</h2>
        <p>Exibimos no protótipo apenas nomes de municípios. Endereços, contatos e práticas consideradas sigilosas não devem ser incluídos no conteúdo público.</p>
        <h2>Direitos e solicitações</h2>
        <p>O canal institucional, os procedimentos de atendimento e a política jurídica definitiva deverão ser definidos antes do lançamento, com revisão à luz da LGPD.</p>
        <p className="note">Esta página descreve decisões de interface e não substitui uma política jurídica validada nem controles de segurança no servidor.</p>
      </div>
    </Page>
  );
}
