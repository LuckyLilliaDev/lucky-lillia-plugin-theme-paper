export default function apply(ctx) {
  if (!ctx.theme?.register) throw new Error('素纸主题需要支持主题插件的新版 LuckyLillia WebUI')
  const stopTheme = ctx.theme.register({
    id: 'paper', title: '素纸', description: '米白与炭黑的纯色背景、直角卡片。',
    css: '.card { border-radius: var(--r-card); }',
    light: {
      tokens: {
        '--accent': '#5a554b', '--accent-strong': '#36322b',
        '--accent-from': '#787166', '--accent-to': '#454139',
        '--r-card': '3px', '--glass-tint': '255 253 247', '--glass-alpha-card': '1',
      },
      background: '#eeeae1',
    },
    dark: {
      tokens: {
        '--accent': '#d1c6ac', '--accent-strong': '#b9a887',
        '--accent-from': '#786e59', '--accent-to': '#4d4639',
        '--r-card': '3px', '--glass-tint': '35 33 29', '--glass-alpha-card': '1',
      },
      background: '#191815',
    },
  })
  // Preserve an existing choice when replacing the old demonstration package.
  if (ctx.theme.get().selected === 'luckylillia-plugin-theme-demo|paper') ctx.theme.select('paper')
  const redirectLegacy = () => {
    if (window.location.hash.slice(1).split('?')[0] === 'luckylillia-plugin-theme-demo:preview') window.location.replace('#webui')
  }
  window.addEventListener('hashchange', redirectLegacy)
  redirectLegacy()
  return () => { window.removeEventListener('hashchange', redirectLegacy); stopTheme() }
}
