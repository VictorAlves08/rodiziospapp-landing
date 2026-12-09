# rodiziospapp.com.br — Landing page

Landing page oficial do app **Rodízio SP**, publicado na Google Play Store
(`com.victoroliveiraapps.rodiziosp`), para motoristas de São Paulo evitarem multas do rodízio municipal.

## Estrutura

```
.
├── index.html   # Página única (hero com screenshots, serviços, FAQ)
├── style.css    # Estilos (mobile first, aurora só em CSS)
├── script.js    # Destaca o dia do rodízio e anima a entrada
├── img/         # Screenshots do app, ícones e imagem Open Graph
├── CNAME        # Domínio próprio para o GitHub Pages
└── README.md
```

Abre direto no navegador: basta clicar no `index.html`, sem build.

## Publicação

Site estático servido pelo **GitHub Pages** com domínio próprio `rodiziospapp.com.br`.

1. Em *Settings → Pages*, escolha a branch `main` e a pasta `/ (root)`.
2. No registro do domínio (Registro.br), aponte os registros `A` do apex para os IPs do GitHub Pages
   (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) e um `CNAME` de `www` para `victoralves08.github.io`.
3. Ative *Enforce HTTPS* quando o certificado for emitido.

## Aviso legal

O Rodízio SP é um aplicativo independente e não possui vínculo com a Prefeitura de São Paulo ou com a CET.
