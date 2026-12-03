# Tendas e Companhia — Corte a laser

Catálogo de painéis de chapa: 4 modelos e 24 desenhos, com orçamento pelo WhatsApp, informações da empresa, eventos, clientes e localização.

## Colocar no GitHub e na Vercel

1. Extraia o ZIP no computador (não envie o ZIP fechado ao GitHub).
2. Crie um repositório no GitHub e envie os arquivos extraídos, incluindo os arquivos que começam com ponto, mantendo as pastas.
3. Na Vercel, clique em **Add New → Project**, selecione o repositório e clique em **Import**.
4. Escolha **Other** em Framework Preset, **Node.js 22.x**, e deixe a pasta raiz como está.
5. Comando de instalação: `bun install --frozen-lockfile`. Comando de build: `bun run build`. Não force uma pasta de saída: o Nitro gera `.vercel/output` no formato da Vercel.
6. Clique em **Deploy**. Não é necessário cadastrar chave ou variável de ambiente para este catálogo.

O ZIP inclui as fotos e logos em `public/media`, e os arquivos de referência apontam para essas cópias locais. Não depende do site da empresa para servir as imagens.

**Importante:** esta é uma loja por orçamento, sem carrinho ou pagamento online. Vercel hospeda o site, não processa compras. Os botões encaminham para (62) 3233-0952; confirme que este é o WhatsApp desejado antes de divulgar. Os 24 desenhos são sugestões visuais, não arquivos técnicos aprovados para corte: medidas, espessura, pontes, acabamento e fabricação precisam ser definidos com a equipe.

A configuração para Vercel foi preparada; a publicação na sua conta ainda precisa ser feita por você.

## Desenvolvimento local

Com Node.js 22 e Bun instalados:

```sh
bun install --frozen-lockfile
bun run dev
```

Testes: `bun run test`.

## Conteúdo

- `src/lib/modelos.ts`: modelos, opções, nomes e descrições.
- `src/components/LaserPanel.tsx`: desenhos SVG determinísticos.
- `src/lib/empresa.ts`: endereço, clientes, projetos e redes.
- `src/lib/whatsapp.ts`: telefone e links de orçamento.
- `src/styles.css`: cores e fontes.

Fotos, logos e dados institucionais: tendasecia.com.br. As imagens dos eventos representam trabalhos de tendas e galpões, não peças decorativas de corte a laser.
