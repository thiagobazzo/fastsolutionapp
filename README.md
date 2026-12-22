# FastSolutionApp

Site institucional da FastSolutionApp: soluções tecnológicas rápidas e 100% personalizáveis.

Site estático, sem etapa de build. Fica em `/var/www/fastsolutionapp`, servido por nginx.

- Páginas: `index`, `produtos`, `case`, `metodo`, `contato` e as pastas `demo/`, `privacidade/` e `termos/`.
- Os nomes dos produtos ficam nos elementos com `data-nome` (em `index.html` e `produtos.html`).
- `demo/?p=vendas` já marca o produto (`vendas`, `atendimento`, `agenda`); `demo/?post=05` diz ao robô de qual post do Instagram a pessoa veio.
- Ao publicar, não apague a pasta `instagram/` do servidor: ela guarda as mídias dos posts e não está neste repositório.
