# CLAUDE.md — Instrucoes para AI Agents

## Resumo do Projeto

`@brasil-fiscal/sped-fiscal` eh uma lib TypeScript para geracao e leitura de arquivos EFD ICMS/IPI (SPED Fiscal). Ela monta o arquivo TXT no layout oficial, valida campos e faz parsing de arquivos existentes.

## Arquitetura (Clean Architecture)

```
src/
  core/         → Fachada (SpedFiscal) — metodos gerar() e ler()
  domain/       → Entidades puras e schemas Zod para cada registro
  contracts/    → Interfaces (Writer, Reader, Validator)
  application/  → Use cases de geracao e parsing
  infra/        → Writer TXT (pipe-delimited), Reader linha a linha
  shared/       → Constantes, helpers de formatacao, classes de erro
```

### Regra de Dependencia

- `domain/` → nao depende de nada
- `contracts/` → depende apenas de `domain/`
- `application/` → depende de `contracts/` e `domain/`
- `infra/` → implementa `contracts/`, depende de `domain/`
- `core/` → conecta `infra/` em `application/`

## Comandos

```bash
npm test          # Rodar testes (node:test runner)
npm run lint      # ESLint
npm run build     # Compilacao TypeScript
npm run format    # Prettier
```

## Convencoes de Codigo

- TypeScript strict mode, return types explicitos
- Single quotes, semicolons, sem trailing commas, 100 chars/linha
- Interfaces: PascalCase, SEM prefixo `I`
- Use cases: sufixo `UseCase`, metodo unico `execute()`
- Erros: estendem classe base `SpedError`
- Arquivos: PascalCase para classes, kebab-case para helpers/constantes
- Testes: mesmo nome do arquivo + `.spec.ts` em `tests/`

## Contexto do Dominio

### Formato do Arquivo EFD

- Arquivo TXT com campos delimitados por `|` (pipe)
- Cada linha: `|REG|CAMPO1|CAMPO2|...|`
- Primeiro campo eh sempre o codigo do registro (ex.: `0000`, `C100`, `E110`)
- Registros organizados em blocos (0, C, D, E, G, H, K, 1, 9)
- Hierarquia pai-filho (ex.: C100 → C170 → C171)

### Formatacao de Campos

- Datas: `ddMMyyyy` (ex.: `01012024`)
- Decimais: sem ponto/virgula, ultimas N casas sao decimais (ex.: `150000` = 1500.00 com 2 decimais)
- Campos vazios: `||` (dois pipes consecutivos)
- Alfanumericos: texto livre, sem padding

### Registros Obrigatorios

Todo arquivo EFD deve conter no minimo:
- `|0000|` — Abertura do arquivo
- `|0001|` — Abertura do Bloco 0
- `|0990|` — Encerramento do Bloco 0
- `|9001|` — Abertura do Bloco 9
- `|9900|` — Totalizadores (um para cada registro presente)
- `|9990|` — Encerramento do Bloco 9
- `|9999|` — Encerramento do arquivo

## Principios de Design

1. **Zero dependencias em runtime** — apenas Zod
2. **Contratos primeiro** — Writer/Reader sao interfaces
3. **Entidades imutaveis** — readonly apos construcao
4. **Falhar rapido** — validacao Zod na entrada
5. **Bidirecional** — tudo que gera deve poder ler, e vice-versa

## O que NAO fazer

- Nao adicione dependencias de runtime
- Nao importe `infra/` de `domain/` ou `application/`
- Nao adicione side effects na camada `domain/`
- Nao use containers de DI ou decorators
- Nao faca commit de arquivos de exemplo com dados reais
