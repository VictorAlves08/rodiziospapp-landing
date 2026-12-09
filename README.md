# rodiziospapp.com.br — Landing page

Landing page oficial do app **Rodízio SP**, publicado na Google Play Store
(`com.victoroliveiraapps.rodiziosp`), para motoristas de São Paulo evitarem multas do rodízio municipal.

## Estrutura

```
.
├── index.html   # Página principal (esqueleto)
├── CNAME        # Domínio próprio para o GitHub Pages
└── README.md
```

## Publicação

Site estático servido pelo **GitHub Pages** com domínio próprio `rodiziospapp.com.br`.

1. Em *Settings → Pages*, escolha a branch `main` e a pasta `/ (root)`.
2. No registro do domínio (Registro.br), aponte os registros `A` do apex para os IPs do GitHub Pages
   (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) e um `CNAME` de `www` para `victoralves08.github.io`.
3. Ative *Enforce HTTPS* quando o certificado for emitido.

## Aviso legal

O Rodízio SP é um aplicativo independente e não possui vínculo com a Prefeitura de São Paulo ou com a CET.
