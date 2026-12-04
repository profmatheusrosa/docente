# Perfil docente — Matheus Rosa

Site pessoal acadêmico em português, inspirado na organização de página de disciplina/documentação da CompSci 101 da Duke. Este repositório contém somente a nova versão: perfil, disciplinas ministradas, materiais de ensino (seção preparada; arquivos serão adicionados quando fornecidos), experiência e formação. Não inclui as páginas clássica ou de currículo.

A página original consultada foi https://courses.cs.duke.edu/spring26/compsci101/. A implementação usa React, TypeScript e Vite, seguindo uma composição visual semelhante ao tema VitePress, sem copiar marca, textos ou alegar vínculo com Duke.

## Desenvolvimento local

```bash
npm ci
npm run dev
```

## Build para GitHub Pages

O workflow em `.github/workflows/deploy.yml` compila o site e publica em GitHub Pages a cada atualização de `main`. O caminho base é calculado pelo nome do repositório. Para executar localmente com o mesmo caminho, defina `VITE_BASE_PATH=/nome-do-repositorio/` antes de `npm run build`.

## Navegação

A navegação lateral segue o padrão documental do VitePress: grupos de primeiro nível com links filhos. **Perfil** e **Disciplinas** são grupos independentes e expansíveis; **Materiais de ensino** fica subordinado a **Disciplinas**. Em telas estreitas, o menu principal inteiro fica recolhido atrás do botão **Menu** e pode ser aberto ou fechado; os grupos principais também podem ser recolhidos individualmente. A barra superior não contém os antigos links à direita. Em telas largas, **On this page** fica fixo na coluna superior direita; em telas menores, o mesmo índice aparece como atalho expansível no canto superior direito. Referências: [sidebar do tema padrão](https://vitepress.dev/reference/default-theme-sidebar), [navbar do tema padrão](https://vitepress.dev/reference/default-theme-nav) e [página CompSci 101 da Duke](https://courses.cs.duke.edu/spring26/compsci101/).
