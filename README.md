# Perfil docente — Matheus Rosa

Site pessoal acadêmico em português, inspirado na organização de página de disciplina/documentação da CompSci 101 da Duke. Este repositório contém somente a nova versão, com as visões independentes Perfil, Disciplinas e Extensão e voluntariado. A página de LTP1 referencia materiais públicos do repositório [profmatheusrosa/ETB-LTP1](https://github.com/profmatheusrosa/ETB-LTP1) e os slides associados. Não inclui as páginas clássica ou de currículo.

A página original consultada foi https://courses.cs.duke.edu/spring26/compsci101/. A implementação usa React, TypeScript e Vite, seguindo uma composição visual semelhante ao tema VitePress, sem copiar marca, textos ou alegar vínculo com Duke.

## Desenvolvimento local

```bash
npm ci
npm run dev
```

## Build para GitHub Pages

O workflow em `.github/workflows/deploy.yml` compila o site e publica em GitHub Pages a cada atualização de `main`. O caminho base é calculado pelo nome do repositório. Para executar localmente com o mesmo caminho, defina `VITE_BASE_PATH=/nome-do-repositorio/` antes de `npm run build`.

## Navegação

A navegação fica na lateral esquerda, seguindo o padrão documental do VitePress: grupos principais expansíveis com links filhos. **Perfil**, **Disciplinas** e **Extensão e voluntariado** são visões principais independentes; experiência, formação e contato aparecem apenas em **Perfil**, enquanto disciplinas ministradas e materiais aparecem apenas em **Disciplinas**. **Materiais de ensino** é filho de **Disciplinas**. Em telas estreitas, a sidebar lateral recolhe-se atrás do botão **Menu**, e os grupos também podem ser recolhidos individualmente. A foto de perfil pública do GitHub é usada como logo junto ao nome e como favicon. A barra superior não contém os antigos links à direita. Em telas largas, **On this page** fica fixo na coluna superior direita; em telas menores, o mesmo índice aparece como atalho expansível no canto superior direito. Referências: [sidebar do tema padrão](https://vitepress.dev/reference/default-theme-sidebar), [navbar do tema padrão](https://vitepress.dev/reference/default-theme-nav) e [página CompSci 101 da Duke](https://courses.cs.duke.edu/spring26/compsci101/).

## Referências de conteúdo — LTP1

Os tópicos e recursos apresentados na visão Disciplinas foram sintetizados a partir do [README do ETB-LTP1](https://github.com/profmatheusrosa/ETB-LTP1/blob/main/README.md), do [material teórico do Módulo 1](https://github.com/profmatheusrosa/ETB-LTP1/blob/main/teoria/modulo1/modulo1.md), das [listas de exercícios](https://github.com/profmatheusrosa/ETB-LTP1/tree/main/exercicios) e dos [projetos práticos](https://github.com/profmatheusrosa/ETB-LTP1/tree/main/projetos). Os links levam às versões integrais mantidas no repositório de referência.

## Referências de conteúdo — extensão e voluntariado

Os nomes, anos e descrições das atividades pessoais refletem informações biográficas fornecidas pelo titular. As referências públicas abaixo contextualizam o PROEJA-Transiarte, sem comprovar individualmente a participação descrita na página: [Fórum EJA DF — TransiArte/PROEJA](https://forumeja.org.br/df/transiarte-proeja/) e [capítulo acadêmico no repositório da Universidade de Brasília](https://repositorio.unb.br/bitstream/10482/39773/1/CAPITULO_ConstrucaoPROEJA-Transiarte.pdf).
