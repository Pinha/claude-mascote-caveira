import type { Register } from 'claude-code'

// Cada linha = 1 "pixel"; 2 linhas viram 1 linha do terminal (meio-blocos ▀/▄).
const PIXELS = [
  ".LLLLLLL.",
  ".LELLLEL.",
  "LLELDLELL",
  "MLDLDLDLM",
  ".DMDMDMD.",
  ".D.....D.",
]
const COR: Record<string, string> = {
  L: '#EDE0C4', // creme claro
  M: '#C9B48F', // bege médio
  D: '#9A8466', // marrom
  E: '#1E1712', // olhos
}

export const register: Register = on => {
  on('ui.render', { component: 'Welcome' }, ($, e) => {
    const { Box, Text } = $.ui.resolve(e)
    const p = e.props
    const linhas = []
    for (let r = 0; r < PIXELS.length; r += 2) {
      const cima = PIXELS[r], baixo = PIXELS[r + 1]
      const celulas = []
      for (let c = 0; c < cima.length; c++) {
        const t = COR[cima[c]], b = COR[baixo[c]]
        if (!t && !b) celulas.push(<Text key={c}> </Text>)
        else if (t && !b) celulas.push(<Text key={c} color={t}>▀</Text>)
        else if (!t && b) celulas.push(<Text key={c} color={b}>▄</Text>)
        else celulas.push(<Text key={c} color={t} backgroundColor={b}>▀</Text>)
      }
      linhas.push(<Box key={r} flexDirection="row">{celulas}</Box>)
    }
    return (
      <Box flexDirection="row" gap={2}>
        <Box flexDirection="column">{linhas}</Box>
        <Box flexDirection="column">
          <Text bold>Claude Code <Text dimColor>v{p.version}</Text></Text>
          <Text dimColor>{p.model}{p.plan ? ` · ${p.plan}` : ''}</Text>
          {p.cwd ? <Text dimColor>{p.cwd}</Text> : null}
          {p.agent ? <Text dimColor>agente: {p.agent}</Text> : null}
        </Box>
      </Box>
    )
  })
}
