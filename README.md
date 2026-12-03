# mascote-caveira

Mod para o Claude Code que troca o mascote laranja do cabeçalho de boas-vindas do terminal por uma caveira em pixel-art bege, no mesmo tamanho do original (9 colunas × 3 linhas). Versão, modelo, plano e pasta continuam ao lado, como antes. Funciona só no terminal.

O desenho foi inspirado nas caveiras dos esqueletos de Minecraft. Projeto de fã, sem vínculo com a Mojang ou a Microsoft.

## Instalação

No prompt de uma sessão do Claude Code no terminal:

```
/plugin install mascote-caveira --marketplace Pinha/claude-mascote-caveira
```

Responda `y` para adicionar o marketplace e escolha o escopo (user, com Enter). A caveira aparece a partir da próxima sessão.

Pelo shell:

```
claude plugin install mascote-caveira --marketplace Pinha/claude-mascote-caveira
```

No app desktop, onde `/plugin` não roda: clique em + ao lado da caixa do prompt, depois Plugins, Add marketplace com `Pinha/claude-mascote-caveira`, depois Add plugin.

## Personalizar

Edite o desenho em `hooks/register.tsx`: a matriz `PIXELS` (duas linhas de pixels por linha do terminal) e as cores em `COR`.
