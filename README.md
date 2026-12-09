# rodiziospapp.com.br — Landing page

Landing page oficial do app **Rodízio SP**, publicado na Google Play Store
(`com.victoroliveiraapps.rodiziosp`), para motoristas de São Paulo evitarem multas do rodízio municipal.

## Estrutura

```
.
├── index.html   # Tela única, sem rolagem: marca, título, selo do Google Play e 3 telas do app
├── style.css    # Estilos (mobile first, aurora só em CSS)
├── script.js    # Animação de entrada (o conteúdo aparece mesmo sem JS)
├── img/         # Screenshots do app, ícones, selo do Google Play e imagem Open Graph
├── scripts/atualizar_play.py           # Lê nota e avaliações na Play Store
└── .github/workflows/atualizar-play.yml  # Roda o script todo dia e faz commit se mudar
├── CNAME        # Domínio próprio para o GitHub Pages
└── README.md
```

Abre direto no navegador: basta clicar no `index.html`, sem build.

## Nota do Google Play

A nota e o número de avaliações ficam escritos no `index.html` (entre `<!--play-nota-->` e no JSON-LD).
O workflow **Atualizar nota do Google Play** roda todo dia às 6h (Brasília) e também pode ser disparado
manualmente na aba *Actions*.

## Publicação

Site estático servido pelo **GitHub Pages** com domínio próprio `rodiziospapp.com.br`.

1. Em *Settings → Pages*, escolha a branch `main` e a pasta `/ (root)`.
2. No registro do domínio (Registro.br), aponte os registros `A` do apex para os IPs do GitHub Pages
   (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) e um `CNAME` de `www` para `victoralves08.github.io`.
3. Ative *Enforce HTTPS* quando o certificado for emitido.

## Aviso legal

O Rodízio SP é um aplicativo independente e não possui vínculo com a Prefeitura de São Paulo ou com a CET.
