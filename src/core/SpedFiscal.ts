export class SpedFiscal {
  static create(): SpedFiscal {
    return new SpedFiscal();
  }

  gerar(_input: unknown): string {
    throw new Error('Not implemented yet — see ROADMAP.md');
  }

  ler(_conteudo: string): unknown {
    throw new Error('Not implemented yet — see ROADMAP.md');
  }
}
