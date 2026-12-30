/**
 * Opens a blank tab carrying this page's styles and returns the element to
 * render into, or null when the browser will not allow it. The preview has no
 * routes of its own to open; in Next.js the plain link replaces this.
 */
export function openTab(title: string): HTMLElement | null {
  let tab: Window | null = null
  try {
    tab = window.open('', '_blank')
    if (!tab) return null
    const { document: page } = tab
    page.title = title
    page.documentElement.lang = 'en'
    const base = page.createElement('base')
    base.href = document.baseURI
    page.head.append(base)
    document.querySelectorAll('style, link[rel="stylesheet"]').forEach((node) => {
      page.head.append(page.importNode(node, true))
    })
    for (const sheet of document.adoptedStyleSheets ?? []) {
      const style = page.createElement('style')
      style.textContent = Array.from(sheet.cssRules, (rule) => rule.cssText).join('\n')
      page.head.append(style)
    }
    const root = page.createElement('div')
    page.body.style.margin = '0'
    page.body.append(root)
    return root
  } catch {
    tab?.close()
    return null
  }
}
