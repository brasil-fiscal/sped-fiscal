# Roadmap — @brasil-fiscal/sped-fiscal

## Fase 1 — Fundacao (MVP)

- [ ] Definir entidades e schemas Zod para registros do Bloco 0 (0000, 0001, 0005, 0100, 0150, 0190, 0200, 0990)
- [ ] Definir entidades e schemas Zod para registros do Bloco 9 (9001, 9900, 9990, 9999)
- [ ] Implementar contratos (Writer, Reader, Validator)
- [ ] Implementar Writer TXT (gera linhas no formato |REG|campo1|campo2|)
- [ ] Implementar Reader/Parser TXT (le arquivo e retorna objetos tipados)
- [ ] Implementar helpers de formatacao (datas ddMMyyyy, decimais sem ponto, padding)
- [ ] Implementar contadores automaticos do Bloco 9
- [ ] Criar fachada SpedFiscal com metodos `gerar()` e `ler()`
- [ ] Testes unitarios para formatacao e parsing
- [ ] Testes de integracao (gerar → ler → comparar)

## Fase 2 — Bloco C (Documentos Fiscais de Mercadorias)

- [ ] Registros C100 (NFe cabecalho) e C170 (itens)
- [ ] Registros C190 (analitico por CFOP)
- [ ] Registros C110 (informacao complementar)
- [ ] Registros C500/C600 (energia eletrica, comunicacao)
- [ ] Registros C800/C860 (cupom fiscal SAT/NFCe)
- [ ] Testes com arquivos reais anonimizados

## Fase 3 — Bloco E (Apuracao ICMS/IPI)

- [ ] Registros E100/E110 (apuracao ICMS proprio)
- [ ] Registros E200/E210 (apuracao ICMS ST)
- [ ] Registros E300/E310 (apuracao ICMS Difal — EC 87/15)
- [ ] Registros E500/E510 (apuracao IPI)
- [ ] Validacao de saldos (debitos - creditos = saldo devedor)

## Fase 4 — Blocos D e G

- [ ] Bloco D — Documentos de servico de transporte (D100, D190, D500)
- [ ] Bloco G — CIAP (G110, G125, G130, G140)
- [ ] Testes de validacao hierarquica (registros pai-filho)

## Fase 5 — Blocos H, K e 1

- [ ] Bloco H — Inventario fisico (H005, H010, H020)
- [ ] Bloco K — Producao e estoque (K100, K200, K210, K220, K230, K250)
- [ ] Bloco 1 — Informacoes complementares (1010, 1100, 1200, 1300, 1390, 1400, 1500, 1600, 1700, 1900)

## Fase 6 — Validacao e Conformidade

- [ ] Validacao completa conforme Guia Pratico EFD ICMS/IPI
- [ ] Regras de obrigatoriedade condicional (campo X obrigatorio se campo Y = Z)
- [ ] Validacao de CFOP vs tipo de operacao
- [ ] Validacao de NCM
- [ ] Totalizadores cruzados (C190 vs E110)
- [ ] Relatorio de inconsistencias

## Fase 7 — Ergonomia e Documentacao

- [ ] Exemplos completos (gerar e ler)
- [ ] Documentacao de todos os registros suportados
- [ ] CLI opcional para validar arquivos existentes
- [ ] Suporte a versoes anteriores do layout (retro-compatibilidade)

## Versoes do Layout

| Versao | Vigencia | Status |
|--------|----------|--------|
| 018 | 2024+ | Alvo principal |
| 017 | 2022-2023 | Futuro |
| 016 | 2021 | Futuro |
