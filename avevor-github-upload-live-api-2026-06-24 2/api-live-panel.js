(function () {
  const endpoints = [
    ['GET', '/api/health', 'Basic gateway heartbeat'],
    ['GET', '/api/system/status', 'Service catalog, modes and integration flags'],
    ['GET', '/api/rates', 'Server-side fee and rate assumptions'],
    ['POST', '/api/market/quotes', 'Ticker/watchlist quote processing'],
    ['POST', '/api/orders/preview', 'Order preview math and risk warnings'],
    ['POST', '/api/eligibility/estimate', 'Credit/borrowing estimate without bureau pull'],
    ['POST', '/api/funds/preview', 'Deposit, withdrawal and transfer preview'],
    ['POST', '/api/family/projection', 'Kids/family account projection math'],
    ['POST', '/api/news/feed', 'Monitored-account news feed'],
  ]

  const css = `
    .avevor-api-launch{position:fixed;right:14px;top:126px;z-index:90;display:flex;align-items:center;gap:8px;border:1px solid rgba(17,24,39,.12);border-radius:999px;background:#fff;padding:11px 14px;color:#111827;font:800 11px/1 system-ui;letter-spacing:.08em;text-transform:uppercase;box-shadow:0 18px 50px -28px rgba(15,23,42,.7)}
    .avevor-api-launch span{width:8px;height:8px;border-radius:999px;background:#2a7560;box-shadow:0 0 0 5px rgba(42,117,96,.13)}
    .avevor-api-section{min-height:100vh;padding:132px 24px 80px;background:linear-gradient(180deg,#fff 0%,#f4f2ee 100%);color:#111827}
    .avevor-api-wrap{width:min(1180px,100%);margin:0 auto}
    .avevor-api-head{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:24px;align-items:end}
    .avevor-api-kicker{font:900 10px/1 system-ui;letter-spacing:.16em;text-transform:uppercase;color:#8a6339}
    .avevor-api-head h1{margin:12px 0 0;font:950 clamp(36px,6vw,76px)/.92 system-ui;letter-spacing:-.06em;color:#111827}
    .avevor-api-head p{max-width:760px;margin:18px 0 0;color:#64748b;font:500 14px/1.8 system-ui}
    .avevor-api-button{border:0;border-radius:16px;background:#111827;padding:15px 18px;color:#fff;font:900 12px/1 system-ui;letter-spacing:.05em;text-transform:uppercase;cursor:pointer}
    .avevor-api-status{margin-top:32px;display:grid;grid-template-columns:1.1fr .9fr;gap:18px}
    .avevor-api-console{border-radius:28px;background:#111827;padding:24px;color:white;box-shadow:0 25px 80px -50px rgba(15,23,42,.85)}
    .avevor-api-console h2{margin:0;font:900 28px/1.1 system-ui;letter-spacing:-.03em}
    .avevor-api-console p{margin:12px 0 0;color:#cbd5e1;font:500 12px/1.7 system-ui}
    .avevor-api-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:18px}
    .avevor-api-card,.avevor-api-endpoint,.avevor-api-panel{border:1px solid rgba(17,24,39,.1);border-radius:20px;background:rgba(255,255,255,.9);padding:17px;box-shadow:0 18px 60px -50px rgba(15,23,42,.65)}
    .avevor-api-card strong,.avevor-api-endpoint strong{display:block;color:#111827;font:900 14px/1.3 system-ui}
    .avevor-api-card small,.avevor-api-endpoint small{display:block;margin-top:7px;color:#64748b;font:600 11px/1.55 system-ui}
    .avevor-api-pill{display:inline-flex;margin-bottom:12px;border-radius:999px;background:#eef2f6;padding:7px 9px;color:#64748b;font:950 9px/1 system-ui;letter-spacing:.1em;text-transform:uppercase}
    .avevor-api-pill.ok{background:rgba(42,117,96,.11);color:#1f6f5a}.avevor-api-pill.warn{background:rgba(214,181,142,.15);color:#8a6339}.avevor-api-pill.fail{background:rgba(225,29,72,.1);color:#be123c}
    .avevor-api-panel h3{margin:0;color:#111827;font:900 20px/1.2 system-ui}.avevor-api-panel pre{white-space:pre-wrap;overflow:auto;max-height:360px;margin:14px 0 0;border-radius:16px;background:#0f172a;padding:15px;color:#dbeafe;font:500 11px/1.6 ui-monospace,SFMono-Regular,Menlo,monospace}
    .avevor-api-endpoints{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:18px}
    .avevor-api-endpoint span{display:inline-flex;margin-bottom:12px;border-radius:999px;background:#111827;padding:6px 8px;color:white;font:950 9px/1 system-ui}
    .avevor-api-note{display:flex;gap:12px;margin-top:18px;border:1px solid rgba(42,117,96,.18);border-radius:20px;background:rgba(42,117,96,.06);padding:16px;color:#475569;font:600 12px/1.7 system-ui}
    @media(max-width:900px){.avevor-api-head,.avevor-api-status{grid-template-columns:1fr}.avevor-api-grid,.avevor-api-endpoints{grid-template-columns:1fr}.avevor-api-launch{top:auto;right:12px;bottom:74px}.avevor-api-section{padding-inline:14px}}
    .dark .avevor-api-section{background:#0d0f12;color:#f8fafc}.dark .avevor-api-head h1,.dark .avevor-api-card strong,.dark .avevor-api-endpoint strong,.dark .avevor-api-panel h3{color:#f8fafc}.dark .avevor-api-head p,.dark .avevor-api-card small,.dark .avevor-api-endpoint small,.dark .avevor-api-note{color:#aab4c2}.dark .avevor-api-card,.dark .avevor-api-endpoint,.dark .avevor-api-panel{background:#15181d;border-color:rgba(255,255,255,.1)}
  `

  const postBody = route => {
    if (route.includes('market/quotes')) return { symbols:[{ symbol:'AAPL', type:'Stock' }, { symbol:'BTC', type:'Crypto' }, { symbol:'USD/CAD', type:'Forex' }] }
    if (route.includes('orders/preview')) return { symbol:'AAPL', side:'Buy', type:'Bracket', quantity:10, entryPrice:234.18, stopPrice:220, takeProfit:260 }
    if (route.includes('eligibility')) return { score:742, income:6800, debt:1564, assets:50000, requested:12000, utilization:24 }
    if (route.includes('funds')) return { mode:'Deposit', amount:500, cash:18420.32 }
    if (route.includes('family')) return { age:10, monthly:150, starter:2500, plan:'Balanced' }
    if (route.includes('news')) return { accounts:['AvevorNews','MarketSignals'], limit:2 }
    return null
  }

  async function callEndpoint(method, route) {
    const options = method === 'POST' ? { method, headers:{ 'content-type':'application/json' }, body:JSON.stringify(postBody(route)) } : {}
    const response = await fetch(route, options)
    const text = await response.text()
    let payload
    try { payload = JSON.parse(text) } catch { payload = { raw:text.slice(0,240) } }
    return { method, route, ok:response.ok, status:response.status, payload }
  }

  function ensureSection() {
    let section = document.getElementById('api')
    if (section?.dataset.avevorInjected) return section
    const main = document.querySelector('main') || document.body
    section = document.createElement('section')
    section.id = 'api'
    section.dataset.avevorInjected = 'true'
    section.className = 'avevor-api-section'
    section.hidden = true
    section.innerHTML = `
      <div class="avevor-api-wrap">
        <div class="avevor-api-head">
          <div>
            <div class="avevor-api-kicker">LIVE API GATEWAY</div>
            <h1>Working model. Demo-safe data.</h1>
            <p>This panel calls the local Avevor API directly. It proves the app has a real backend boundary while keeping brokerage execution, credit reports, bank rails, real money and regulated products out of the browser.</p>
          </div>
          <button class="avevor-api-button" type="button" data-api-run>Run API check</button>
        </div>
        <div class="avevor-api-status">
          <div class="avevor-api-console">
            <h2 data-api-title>Ready to check</h2>
            <p data-api-copy>Click the button to call health, status, rates, market quotes, order preview, eligibility, funds, family projection and news endpoints.</p>
            <div class="avevor-api-grid" data-api-cards></div>
          </div>
          <div class="avevor-api-panel">
            <h3>Latest response</h3>
            <pre data-api-output>{ "status": "waiting" }</pre>
          </div>
        </div>
        <div class="avevor-api-endpoints">
          ${endpoints.map(([method, route, copy]) => `<div class="avevor-api-endpoint"><span>${method}</span><strong>${route}</strong><small>${copy}</small></div>`).join('')}
        </div>
        <div class="avevor-api-note"><strong>Important:</strong><span>This is a live local API-backed prototype using demo adapters. Real market data, trading, banking, credit reporting and regulated account services require approved providers, credentials, licences/registrations, data rights, disclosures, supervision, cybersecurity and audit logging.</span></div>
      </div>
    `
    main.appendChild(section)
    section.querySelector('[data-api-run]').addEventListener('click', runApiCheck)
    return section
  }

  function showApi() {
    const section = ensureSection()
    document.querySelectorAll('main > section').forEach(node => { node.hidden = node !== section })
    section.hidden = false
    document.title = 'Avevor — Live API Gateway'
    history.replaceState(null, '', '#api')
    window.scrollTo({ top:0, behavior:'smooth' })
  }

  async function runApiCheck() {
    const section = ensureSection()
    const title = section.querySelector('[data-api-title]')
    const copy = section.querySelector('[data-api-copy]')
    const cards = section.querySelector('[data-api-cards]')
    const output = section.querySelector('[data-api-output]')
    title.textContent = 'Checking gateway…'
    copy.textContent = 'Calling local endpoints now.'
    cards.innerHTML = ''
    output.textContent = '{ "status": "checking" }'
    const results = []
    for (const [method, route] of endpoints) {
      try { results.push(await callEndpoint(method, route)) }
      catch (error) { results.push({ method, route, ok:false, status:'blocked', payload:{ error:error.message } }) }
    }
    const okCount = results.filter(item => item.ok).length
    title.textContent = `${okCount}/${results.length} endpoints responding`
    copy.textContent = okCount >= 6 ? 'The local API gateway is presentation-ready. Some routes may still be simulated by design.' : 'Some endpoints are missing. Restart Avevor so the updated server/index.mjs is running.'
    cards.innerHTML = results.map(item => `<div class="avevor-api-card"><span class="avevor-api-pill ${item.ok ? 'ok' : item.status === 404 ? 'warn' : 'fail'}">${item.ok ? 'OK' : item.status}</span><strong>${item.route}</strong><small>${item.ok ? 'Responded from server' : (item.payload?.error || 'Unavailable')}</small></div>`).join('')
    output.textContent = JSON.stringify(results, null, 2)
  }

  function init() {
    if (document.getElementById('avevor-api-style')) return
    const style = document.createElement('style')
    style.id = 'avevor-api-style'
    style.textContent = css
    document.head.appendChild(style)
    const launch = document.createElement('button')
    launch.type = 'button'
    launch.className = 'avevor-api-launch'
    launch.innerHTML = '<span></span> Live API'
    launch.addEventListener('click', showApi)
    document.body.appendChild(launch)
    ensureSection()
    if (location.hash === '#api') showApi()
    window.addEventListener('hashchange', () => { if (location.hash === '#api') showApi() })
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(init, 500))
  else setTimeout(init, 500)
})()
