import React, { useEffect, useState } from 'react'

const REPO = 'https://github.com/sohamghugare7/vayu-ai'
const DOWNLOAD = `${REPO}/releases/latest`

function Mark({ className = '' }) {
  return <img className={className} src="/vayu-mark.svg" alt="" aria-hidden="true" />
}

const requests = [
  { command: 'open downloads', route: 'Local command', detail: 'Opens a named folder from a fixed allowlist. No screenshot, model call or API key.', tone: 'local' },
  { command: 'scroll down', route: 'Local command', detail: 'Runs a bounded scroll action through the desktop guard. No screenshot or model call.', tone: 'local' },
  { command: 'label Look here', route: 'Local overlay', detail: 'Draws a temporary label without clicking or typing. No model call.', tone: 'local' },
  { command: 'Point to the Search button', route: 'Local first', detail: 'Vayu AI checks supported control names on your computer before asking a vision model.', tone: 'local' },
  { command: 'Find a pink camera review', route: 'Chosen model', detail: 'Your request and a current screenshot go to the provider you configure. Sensitive actions still need approval.', tone: 'cloud' },
]

function App() {
  const [selected, setSelected] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    const update = () => {
      frame = 0
      if (!reduced) {
        const distance = Math.min(window.scrollY, window.innerHeight * 1.2)
        document.documentElement.style.setProperty('--hero-shift', `${distance * 0.12}px`)
        document.documentElement.style.setProperty('--mark-shift', `${distance * -0.08}px`)
        document.documentElement.style.setProperty('--console-shift', `${distance * 0.05}px`)
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle('is-visible', entry.isIntersecting))
    }, { threshold: 0.16 })
    document.querySelectorAll('[data-reveal]').forEach((node) => observer.observe(node))
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [])

  const current = requests[selected]

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="nav">
        <a className="brand" href="#top" aria-label="Vayu AI home"><Mark /><span>Vayu AI</span></a>
        <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="nav-links" onClick={() => setMenuOpen(!menuOpen)}>Menu</button>
        <nav id="nav-links" className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          <a href="#how">How it works</a><a href="#privacy">Privacy</a><a href="#platforms">Platforms</a><a href={REPO}>GitHub</a>
        </nav>
        <a className="nav-download" href={DOWNLOAD}>Download</a>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-wind wind-one" aria-hidden="true" /><div className="hero-wind wind-two" aria-hidden="true" />
          <Mark className="hero-mark" />
          <div className="hero-copy">
            <p className="kicker">Free and open source. Built in India.</p>
            <h1 id="hero-title">Your desktop,<br />finally listens.</h1>
            <p className="hero-lead">Vayu AI is a voice and text desktop agent for Windows, macOS and Linux. Open apps, scroll, click and get guidance with the AI model you choose.</p>
            <div className="hero-actions"><a className="button primary" href={DOWNLOAD}>Download for Windows</a><a className="button secondary" href="#how">See how it works</a></div>
            <p className="hero-note">MIT licensed. No Vayu AI account required. Local commands work without an API key.</p>
          </div>
          <div className="hero-console" aria-label="Vayu AI command bar illustration">
            <div className="console-top"><Mark /><span>Ask Vayu AI</span><span className="console-dot" /></div>
            <p>“Open Downloads”</p>
            <div className="console-result"><span>Local command</span><strong>No model call</strong></div>
          </div>
        </section>

        <section className="command-section" id="how" aria-labelledby="command-title">
          <div className="section-intro" data-reveal><p className="kicker">Start without setup friction</p><h2 id="command-title">Small requests stay small.</h2><p>Everyday commands run on your computer. You do not need to send a screenshot to a model just to scroll a page or open a folder.</p></div>
          <div className="command-track" data-reveal>
            {requests.slice(0, 4).map((item, index) => <article className="command-card" key={item.command}><span className="command-index">0{index + 1}</span><code>{item.command}</code><p>{item.detail}</p><span className="local-pill">Runs locally</span></article>)}
          </div>
        </section>

        <section className="router-section" aria-labelledby="router-title">
          <div className="router-copy" data-reveal><p className="kicker">The architecture, in the open</p><h2 id="router-title">See the route before you hand over control.</h2><p>Pick a request. This explorer shows the actual routing principle used by the app. It does not execute desktop actions.</p></div>
          <div className="router" data-reveal>
            <div className="request-list" role="tablist" aria-label="Example requests">
              {requests.map((item, index) => <button key={item.command} type="button" role="tab" aria-selected={selected === index} aria-controls="route-panel" className={selected === index ? 'request active' : 'request'} onClick={() => setSelected(index)}>{item.command}<span>→</span></button>)}
            </div>
            <div className="route-panel" id="route-panel" role="tabpanel" aria-live="polite">
              <span className={`route-badge ${current.tone}`}>{current.route}</span><code>{current.command}</code><p>{current.detail}</p>
              <div className="route-flow"><span>Your request</span><i>→</i><span>{current.tone === 'local' ? 'Local guard' : 'Your provider'}</span><i>→</i><span>Controlled result</span></div>
            </div>
          </div>
        </section>

        <section className="privacy-section" id="privacy" aria-labelledby="privacy-title">
          <div className="privacy-heading" data-reveal><p className="kicker">Privacy is a routing decision</p><h2 id="privacy-title">Your model. Your boundaries.</h2></div>
          <div className="privacy-grid">
            <article data-reveal><h3>What stays here</h3><ul><li>Built-in commands and their screen actions</li><li>Speech transcription on Windows and macOS</li><li>Approval choices and Stop</li><li>Provider keys, encrypted with system storage</li></ul></article>
            <article data-reveal><h3>What you choose to share</h3><ul><li>Your request and a screenshot for a model task</li><li>Microphone audio during an opted-in live conversation</li><li>Only with the provider or local server you configure</li><li>No Vayu AI analytics or private backend</li></ul></article>
          </div>
          <p className="privacy-warning" data-reveal>A desktop agent can misread a screen or a request. Watch its actions, close private windows, and use Every click and keystroke approval for sensitive work.</p>
        </section>

        <section className="control-section" aria-labelledby="control-title">
          <div data-reveal><p className="kicker">Human approval is not decoration</p><h2 id="control-title">Stop means stop.</h2><p>Vayu AI checks every model-proposed batch before the first action. Sending, deleting, paying and other sensitive steps can require your approval. A changed target stops the action instead of guessing.</p></div>
          <div className="control-list" data-reveal><div><strong>One task</strong><span>Only one task controls the desktop at a time.</span></div><div><strong>One approval</strong><span>Approval applies once, never to a future action.</span></div><div><strong>One way out</strong><span>Stop cancels pending work from the bar or tray.</span></div></div>
        </section>

        <section className="platform-section" id="platforms" aria-labelledby="platform-title">
          <div className="section-intro" data-reveal><p className="kicker">Windows first. Not Windows only.</p><h2 id="platform-title">One agent, three desktops.</h2></div>
          <div className="platform-grid">
            <article data-reveal><span className="platform-code">WIN</span><h3>Windows</h3><p>Voice and local transcription, UI Automation targets, a custom pointer, and an x64 ZIP download.</p><a href={DOWNLOAD}>Windows downloads →</a></article>
            <article data-reveal><span className="platform-code">MAC</span><h3>macOS</h3><p>Voice and local transcription, Accessibility controls, screen capture, and Apple Silicon builds.</p><a href={DOWNLOAD}>macOS downloads →</a></article>
            <article data-reveal><span className="platform-code">LNX</span><h3>Linux</h3><p>X11 and supported Wayland desktops. Voice needs your Whisper setup or a compatible live model.</p><a href={DOWNLOAD}>Linux downloads →</a></article>
          </div>
          <p className="support-note" data-reveal>Release coverage varies by desktop and compositor. Check the repository’s verified support notes before installing.</p>
        </section>

        <section className="download-section" aria-labelledby="download-title">
          <Mark />
          <div data-reveal><p className="kicker">Free software. Real source code.</p><h2 id="download-title">Make your desktop listen.</h2><p>Download Vayu AI, inspect the code, or bring your own model. Built by Soham Ghugare in India, with credit to the open-source projects that made it possible.</p><div className="hero-actions"><a className="button primary" href={DOWNLOAD}>Download Vayu AI</a><a className="button secondary" href={REPO}>View source on GitHub</a></div></div>
        </section>
      </main>
      <footer><a className="brand" href="#top"><Mark /><span>Vayu AI</span></a><p>Free and open source under the MIT license.</p><div><a href={`${REPO}#security-and-privacy`}>Security</a><a href={`${REPO}/issues`}>Report an issue</a><a href="https://sohamghugare.vercel.app">Soham Ghugare</a></div></footer>
    </>
  )
}

export default App
