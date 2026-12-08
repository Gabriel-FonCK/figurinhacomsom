// Clique no ícone: vai para a aba do WhatsApp Web (ou abre uma) e abre o painel.
const WA = 'https://web.whatsapp.com/'

chrome.action.onClicked.addListener(async (tab) => {
  let target = tab?.url?.startsWith(WA) ? tab : (await chrome.tabs.query({ url: WA + '*' }))[0]
  if (!target) return chrome.tabs.create({ url: WA }) // o botão ♪ aparece na página quando carregar
  await chrome.tabs.update(target.id, { active: true })
  await chrome.windows.update(target.windowId, { focused: true })
  const [{ result } = {}] = await chrome.scripting
    .executeScript({ target: { tabId: target.id }, world: 'MAIN', func: () => (window.__figSom ? (window.__figSom.open(), true) : false) })
    .catch(() => [])
  if (!result) chrome.tabs.reload(target.id) // aba aberta antes de instalar a extensão: recarrega para injetar o painel
})
