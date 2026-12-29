# Solumio — homepage

Homepage em Next.js App Router, TypeScript e CSS nativo. As duas imagens da equipe e o ícone da marca usados na página ficam em `public/images/`. As fotos de referência são mantidas localmente, fora do repositório.

## Executar

```bash
npm ci
npm run dev
```

Para gerar a versão de produção local:

```bash
npm run build
npm run start
```

## Conteúdo pendente de aprovação

- `data/founders.ts` contém identificadores provisórios. Nomes, cargos, biografias, competências, formação, projetos e links precisam ser confirmados pelos quatro integrantes.
- Os cases ficam em estado vazio até haver projetos reais autorizados para publicação.
- O formulário de contato está deliberadamente sem envio. Cadastre um endereço oficial e uma integração antes de ativar o botão.
- `hero-regions.json` guarda os contornos vetoriais no sistema de coordenadas da imagem da hero. O mesmo traçado define a seleção e a área clicável de cada fundador.
- A imagem da equipe na hero é uma composição editada a partir das referências dos fundadores.

## Comandos de verificação

- `npm run lint`
- `npm run build`
