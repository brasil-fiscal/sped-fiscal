# @brasil-fiscal/sped-fiscal

Lib open-source em TypeScript para geracao e leitura de arquivos **EFD ICMS/IPI (SPED Fiscal)** no Brasil. Arquitetura limpa, zero dependencias externas, totalmente plugavel. Parte do ecossistema [`@brasil-fiscal`](https://github.com/brasil-fiscal).

## O que eh EFD ICMS/IPI?

A Escrituracao Fiscal Digital (EFD) ICMS/IPI eh uma obrigacao acessoria mensal do SPED. As empresas geram um arquivo TXT com layout posicional (delimitado por `|`) contendo todos os documentos fiscais, apuracao de ICMS/IPI, inventario e informacoes complementares do periodo.

O arquivo eh validado pelo PVA (Programa Validador e Assinador), assinado digitalmente e transmitido ao fisco.

## Instalacao

```bash
npm install @brasil-fiscal/sped-fiscal
```

## Features

### Geracao de arquivo

- Montagem do arquivo EFD completo a partir de objetos TypeScript
- Todos os blocos: 0 (Abertura), C (Documentos Fiscais), D (Servicos), E (Apuracao), G (CIAP), H (Inventario), K (Producao), 1 (Complementar), 9 (Encerramento)
- Validacao de campos obrigatorios e formatos via Zod
- Contadores de registros automaticos (blocos 9)
- Formatacao correta de datas (ddMMyyyy), decimais e campos alfanumericos

### Leitura/Parsing de arquivo

- Leitura de arquivo EFD existente para objetos TypeScript tipados
- Parsing linha a linha com identificacao automatica de registros
- Validacao estrutural (hierarquia pai-filho entre registros)
- Util para importacao, migracao e auditoria

### Geral

- TypeScript strict mode com tipos completos
- Zero dependencias em runtime (apenas Zod)
- Suporte ao layout vigente (versao 018 — 2024+)
- Extensivel via contratos/interfaces

## Quick Start

### Gerando um arquivo EFD

```typescript
import { SpedFiscal } from '@brasil-fiscal/sped-fiscal';

const sped = SpedFiscal.create();

const arquivo = sped.gerar({
  abertura: {
    dataInicial: new Date('2024-01-01'),
    dataFinal: new Date('2024-01-31'),
    nome: 'EMPRESA TESTE LTDA',
    cnpj: '12345678000195',
    uf: 'MT',
    inscricaoEstadual: '131234567',
    codigoMunicipio: '5103403',
    codigoFinalidade: 0, // 0 = Original
    perfilArquivo: 'A',
  },
  documentos: [
    {
      registro: 'C100',
      indicadorOperacao: '1', // Saida
      indicadorEmitente: '0', // Proprio
      codigoParticipante: 'CLI001',
      modelo: '55',
      serie: '1',
      numero: '000001234',
      chaveNfe: '51240112345678000195550010000012341234567890',
      dataEmissao: new Date('2024-01-15'),
      valorTotal: 1500.00,
      // ... demais campos
    }
  ],
  apuracao: {
    icms: {
      debitosApurados: 270.00,
      creditosApurados: 150.00,
      saldoCredorAnterior: 0,
      // ... demais campos
    }
  }
});

// arquivo = string com todas as linhas no formato |REG|campo1|campo2|...|
writeFileSync('EFD_ICMS_IPI_202401.txt', arquivo);
```

### Lendo um arquivo EFD existente

```typescript
import { SpedFiscal } from '@brasil-fiscal/sped-fiscal';
import { readFileSync } from 'node:fs';

const sped = SpedFiscal.create();

const conteudo = readFileSync('EFD_ICMS_IPI_202401.txt', 'utf-8');
const resultado = sped.ler(conteudo);

console.log(resultado.abertura.nome);       // 'EMPRESA TESTE LTDA'
console.log(resultado.documentos.length);   // quantidade de C100
console.log(resultado.apuracao.icms.saldoDevedor);
```

## Estrutura do Arquivo EFD

O arquivo EFD eh composto por **blocos**, cada um contendo **registros** hierarquicos:

| Bloco | Descricao |
|-------|-----------|
| **0** | Abertura, identificacao e tabelas auxiliares |
| **C** | Documentos fiscais de mercadorias (NFe, NFCe, ECF) |
| **D** | Documentos fiscais de servicos (CTe, comunicacao) |
| **E** | Apuracao do ICMS e IPI |
| **G** | CIAP (Controle de Credito do Ativo Permanente) |
| **H** | Inventario fisico |
| **K** | Controle de producao e estoque |
| **1** | Informacoes complementares |
| **9** | Encerramento e totalizadores |

Cada linha do arquivo segue o formato:
```
|REG|CAMPO1|CAMPO2|CAMPO3|...|
```

## Arquitetura

```
src/
  core/         → Fachada (SpedFiscal) — conecta geracao e parsing
  domain/       → Entidades e schemas Zod para cada registro/bloco
  contracts/    → Interfaces (Writer, Reader, Validator)
  application/  → Use cases de geracao e parsing
  infra/        → Implementacoes concretas (writer TXT, reader linha a linha)
  shared/       → Constantes, helpers, classes de erro
```

## Ecossistema @brasil-fiscal

| Pacote | Status | Descricao |
|--------|--------|-----------|
| [@brasil-fiscal/core](https://github.com/brasil-fiscal/core) | Estavel | Infraestrutura compartilhada |
| [@brasil-fiscal/nfe](https://github.com/brasil-fiscal/nfe) | Estavel | NFe e NFC-e |
| **@brasil-fiscal/sped-fiscal** | Em desenvolvimento | EFD ICMS/IPI (este pacote) |
| [@brasil-fiscal/sped-contribuicoes](https://github.com/brasil-fiscal/sped-contribuicoes) | Em desenvolvimento | EFD Contribuicoes |
| [@brasil-fiscal/sintegra](https://github.com/brasil-fiscal/sintegra) | Em desenvolvimento | SINTEGRA |

## Requisitos

- Node.js >= 18
- TypeScript >= 5.5

## Desenvolvimento

```bash
git clone https://github.com/brasil-fiscal/sped-fiscal.git
cd sped-fiscal
npm install
npm test
npm run lint
npm run build
```

## Licenca

[MIT](LICENSE)
