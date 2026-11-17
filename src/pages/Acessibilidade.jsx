import React from 'react';
import Page from '../components/Page';

export default function Acessibilidade() {
  return (
    <Page
      eyebrow="Inclusão"
      title="Acessibilidade"
      intro="Queremos que a memória seja acessível a diferentes formas de ler, ouvir e navegar."
    >
      <div className="container narrow prose bottom-space">
        <h2>Recursos disponíveis</h2>
        <p>Navegação por teclado, link para pular ao conteúdo, opções de tamanho de texto, alto contraste e redução de movimento. Os conteúdos audiovisuais publicados deverão ter alternativas textuais.</p>
        <h2>Compromisso de evolução</h2>
        <p>A meta do projeto é a WCAG 2.2 AA. A conformidade depende de auditorias automáticas, testes manuais e avaliação com pessoas usuárias de tecnologias assistivas.</p>
        <h2>Relatar uma barreira</h2>
        <p>O contato oficial para relatos de acessibilidade será publicado antes da disponibilização pública do acervo.</p>
      </div>
    </Page>
  );
}
