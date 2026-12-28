const banner = document.getElementById('offline')
const status = () => {
  banner.textContent = navigator.onLine ? '' : 'Offline · You can continue working with downloaded tools.'
}
addEventListener('offline', status)
addEventListener('online', status)
status()
if ('serviceWorker' in navigator) {
  addEventListener('load', () => {
    if (location.pathname === '/app/' || navigator.serviceWorker.controller)
      navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).catch(() => {
        banner.textContent = 'Offline installation unavailable. Keep this tab open while working.'
      })
  })
}
try {
  if (localStorage.getItem('ic.measure') === 'yes') {
    const key = 'ic.aggregate.v2',
      counts = JSON.parse(localStorage.getItem(key) || '{}')
    const add = (k) => (counts[k] = (counts[k] || 0) + 1)
    if (!sessionStorage.getItem('ic.visit')) {
      if (counts.visit) add('return_visit')
      add('visit')
      add(innerWidth < 768 ? 'mobile' : 'desktop')
      add(location.pathname === '/' ? 'home' : 'guide')
      add(
        !document.referrer
          ? 'direct'
          : /google\.|bing\.|duckduckgo\./.test(document.referrer)
            ? 'search'
            : 'referral',
      )
      sessionStorage.setItem('ic.visit', '1')
    }
    if (location.pathname === '/pricing/') add('pro_page_viewed')
    localStorage.setItem(key, JSON.stringify(counts))
  }
} catch {}
// The menu remains keyboard operable with JavaScript disabled.
const menu = document.querySelector('.mobile-nav')
if (menu) {
  document.addEventListener('click', (event) => {
    if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false
  })
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false
      menu.querySelector('summary').focus()
    }
  })
}
