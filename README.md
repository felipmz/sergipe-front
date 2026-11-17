# De mão em mão — front-end React

Protótipo navegável mobile-first inspirado nas diretrizes do documento `Projeto_sergipe.pdf`.

## Executar

Requisitos: Node.js 20.19+ ou 22+.

```bash
npm install
npm run dev
```

Acesse o endereço local indicado pelo Vite. Para gerar a versão estática: `npm run build`.

## Rotas

- `/` — Início
- `/catalogo` e `/catalogo/:id` — catálogo e fichas
- `/vozes` e `/vozes/:id` — índice de perfis e páginas de pessoas
- `/mapa` — explorador de localidades e lista acessível
- `/o-fazer-no-presente` e `/artigos/:id` — editorial e artigos
- `/sobre` — projeto e compromisso ético
- `/privacidade` e `/acessibilidade` — páginas institucionais

## Privacidade e segurança

- Todos os registros são **dados demonstrativos**, sem nomes, entrevistas, áudios ou imagens reais de participantes.
- Não há bibliotecas de rastreamento, cookies de publicidade, serviços de fonte externa ou envio de formulários.
- Preferências de leitura ficam em `localStorage` no dispositivo do visitante.
- A localização pública é apresentada apenas em nível de município. O mapa é **esquemático**, não georreferenciado.
- O front-end **não implementa** autenticação, gestão de consentimentos, painel de edição, HTTPS, CSP, proteção CSRF ou políticas de retenção. Essas medidas dependem de backend, infraestrutura e validação jurídica.
- Antes da publicação real: implementar API/CMS com controle de acesso, MFA, fluxo de consentimento e retirada, revisão editorial, validação de uploads, backups, política LGPD, HTTPS, cabeçalhos de segurança e auditorias WCAG 2.2 AA.
- O conteúdo real deve ser substituído somente após apuração, créditos, consentimento e revisão.

## Organização

- `src/main.jsx`: ponto de entrada (monta o React e o roteador).
- `src/App.jsx`: layout da aplicação (cabeçalho, conteúdo e rodapé).
- `src/AppRoutes.jsx`: escolhe a página de acordo com o caminho.
- `src/pages/`: uma página por arquivo (`Home`, `Catalogo`, `Tecnica`, `Vozes`, `Pessoa`, `Mapa`, `Fazer`, `Artigo`, `Sobre`, `Privacidade`, `Acessibilidade`).
- `src/components/`: componentes reutilizáveis (`Header`, `Footer`, `Page`, cartões etc.).
- `src/hooks/`: hooks próprios (`useReadingPreferences`).
- `src/utils/`: funções auxiliares (`share`).
- `src/nav.js`: itens do menu.
- `src/data.js`: exemplos editoriais.
- `src/style.css`: tokens visuais e estilos responsivos.

Este pacote é um front-end funcional de demonstração, não um produto pronto para produção nem uma garantia de conformidade de segurança/acessibilidade.
