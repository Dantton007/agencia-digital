# ORBE — Marketing Agency / Edição 03

Projeto acadêmico em React, TypeScript e Vite. Pasta `agencia-digital`.

## Executar

Node.js 20.19+ ou 22+ recomendado. Abra a pasta (a que contém `package.json`) no VS Code e execute:

```sh
npm install
npm run dev
```

Acesse o endereço informado no terminal. Login de demonstração: `admin@agencia.com` / `123456`.
`npm run build` verifica tipos TypeScript e gera o build de produção.

## Design

Direção editorial futurista: preto grafite, branco quente, metalizados discretos, halftone, wireframe, tipografia geométrica + serifada e microtipografia monoespaçada. Logo ORBE preservada. A Home usa uma composição assimétrica de cartões 2+3 e o planeta em Canvas possui rotação automática, hover, arraste, inércia, zoom, pausa, reset e setas do teclado.

Cada módulo possui linguagem visual e arquitetura de informação própria:
- **CRM:** verde mineral, carteira em pipeline por etapa, indicadores e editor de cliente sob demanda. Score heurístico baseado nos dados informados.
- **Copy & Story:** lavanda, estúdio editorial com prévia reativa, modelos de rascunho, prompts e biblioteca.
- **Criação de Mídia:** azul aço, prancheta com proporções quadrada, vertical, stories e paisagem, especificação e briefing.
- **Gestor de Campanhas:** âmbar, KPIs agregados, comparação orçamento/realizado, filtros orgânico/pago e relatório individual.
- **Auditor:** cobre rosado, progresso de checklist, grupos de critérios, evidências, pareceres e aceites locais.
- **Visão Geral:** total de registros e projetos, atividade por módulo e registros recentes.
- **Projetos:** quadro de etapas, cadastro, edição, exclusão, cliente e prazo.
- **Configurações:** exportação unificada de módulos e projetos e encerramento de sessão.
- Login e Home completam as dez páginas.

## Dados e limites

As chaves `orbe_v2_*` foram preservadas: registros anteriores continuam disponíveis na mesma origem do navegador (endereço, protocolo e porta). Faça backup antes de substituir a versão anterior. Projetos utilizam uma chave separada. A exportação JSON é um arquivo de dados, não um mecanismo de restauração automática.

Use somente dados fictícios. Não há banco de dados, autenticação segura, modelo preditivo treinado, API de IA, geração de mídia nem publicação ou cobrança de anúncios. A prancheta representa proporção e conteúdo do briefing; o texto é montado localmente por templates; métricas e pareceres usam entradas declaradas. Não há validação jurídica ou assinatura certificada. Não informe senhas, tokens ou dados pessoais reais.

## Validação

Sintaxe TS/TSX verificada por transpileModule e CSS analisado por PostCSS. O npm install falhou neste ambiente por resolução DNS do registry, impedindo build completo com as dependências e teste real de navegação. O pacote contém código-fonte, não node_modules.

## Edição 04 — Continuum

A Home utiliza uma escultura orbital de pontos e linhas projetados em 3D, em Canvas 2D, integrada ao fundo da seção. O mouse atua em toda a área do hero, com interpolação temporal exponencial e sem reinício de fase na entrada/saída. A animação pode ser pausada e retomada; também respeita a preferência de movimento reduzido e suspende os quadros quando sai da área visível ou a aba fica oculta. No celular a animação funciona automaticamente sem capturar os gestos de rolagem.

A cor institucional passa a ser prata acetinada (`#C7D3DF`), sobre obsidiana azulada (`#080A0E`). A marca ORBE, as frases editoriais, as cores individuais dos cinco módulos, as rotas, a autenticação demonstrativa e as chaves de armazenamento da V3 foram preservadas. A nova Home tem cards assimétricos e gráficos integrados às superfícies. Não há migração de dados necessária, desde que o endereço e a porta permaneçam os mesmos.

Validação desta edição: checagem de sintaxe TypeScript/TSX, checagem de tipos do renderizador independente e inspeção CSS; prévia isolada da Home e do motor de animação em Chromium (layout desktop e móvel, movimento contínuo sob cursor, pausa e retomada). O build integrado do React não foi executado porque o registro NPM não estava acessível no ambiente. Para validar no ambiente local: `npm install`, `npm run build` e `npm run dev`.

## Edição 05 — Signature Orbit

Apenas a Home foi revisada: órbita elíptica inspirada na marca, curvas prateadas e satélites luminosos, interação suavizada em toda a área do hero. O rodapé inclui os cinco integrantes do grupo. A animação da tela de login e as páginas internas permanecem como na edição 04.
