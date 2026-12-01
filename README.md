# De ponto em ponto — front-end React

Protótipo navegável mobile-first inspirado nas diretrizes do documento `Projeto_sergipe.pdf`.

## Executar

Requisitos: Node.js 20.19+ ou 22+.

```bash
npm install
npm run dev
```

Acesse o endereço local indicado pelo Vite. Para gerar a versão estática: `npm run build`.

## Dados da equipe e fotos

- Defina `VITE_CONTATO_EMAIL` no ambiente de publicação ou em `.env.local` para habilitar os links de e-mail em Contato, LGPD e no rodapé. Informe um endereço público da equipe.
- Complete `projeto` e `equipe` em `src/data.js` quando os dados acadêmicos e o `papel` de cada integrante estiverem confirmados.
- Para incluir um retrato no “Quem somos”, salve a imagem em `public/fotos/equipe/` e preencha o campo `foto` do integrante em `src/data.js`.
- Salve as fotos em `public/fotos/` e registre em `fotos`, em `src/data.js`, o caminho `src` (por exemplo, `/fotos/divina-pastora.jpg`), o texto alternativo `alt`, a `legenda` e o `credito`. Informe `url` e `licenca` quando se aplicarem.
- As chaves `rendaIrlandesa`, `redende` e `ifs` estão prontas para receber os registros. Nas fichas do catálogo, `foto` define a miniatura do cartão e `fotos` reúne as imagens da galeria, quando houver.

## Rotas

- `/` — Início
- `/catalogo` e `/catalogo/:id` — catálogo e fichas
- `/vozes` e `/vozes/:id` — índice de perfis e páginas de pessoas
- `/mapa` — explorador de localidades e lista acessível
- `/o-fazer-no-presente` e `/artigos/:id` — editorial e artigos
- `/sobre` — quem somos: projeto, equipe, fontes e sites de referência
- `/contato` — fale conosco e como contribuir
- `/privacidade` — termos de privacidade (LGPD)
- `/acessibilidade` — acessibilidade

## Privacidade e segurança

- As fichas de técnicas usam pesquisa documental, com a fonte indicada em cada uma. As vozes continuam **demonstrativas**, sem nomes, entrevistas, áudios ou imagens reais de participantes.
- As fotos do Wikimedia Commons exibem autor, licença e link na legenda. Os retratos em `public/fotos/equipe/` foram enviados pela equipe.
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
- `src/pages/`: uma página por arquivo (`Home`, `Catalogo`, `Tecnica`, `Vozes`, `Pessoa`, `Mapa`, `Fazer`, `Artigo`, `Sobre`, `Contato`, `Privacidade`, `Acessibilidade`).
- `src/components/`: componentes reutilizáveis (`Header`, `Footer`, `Page`, `Photo`, cartões etc.).
- `src/hooks/`: hooks próprios (`useReadingPreferences`).
- `src/utils/`: funções auxiliares (`share`).
- `src/nav.js`: itens do menu.
- `src/data.js`: dados do projeto e da equipe, fotos com créditos, fontes, técnicas, vozes e artigos.
- `public/fotos/`: fotos usadas no site.
- `src/style.css`: tokens visuais e estilos responsivos.

Este pacote é um front-end funcional de demonstração, não um produto pronto para produção nem uma garantia de conformidade de segurança/acessibilidade.
