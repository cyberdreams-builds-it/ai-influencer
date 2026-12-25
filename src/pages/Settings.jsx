import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { startHiggsfieldOAuthPopup, disconnectHF, isHFConnected } from '../utils/higgsfieldAuth'
import { useTheme } from '../context/theme'

function Section({ title, children }) {
  return (
    <div style={{ background: 'var(--surface)', borderRadius: 16, border: '1px solid var(--border-subtle)', overflow: 'hidden', marginBottom: 16 }}>
      <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-subtle)' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{title}</div>
      </div>
      <div style={{ padding: '20px 24px' }}>{children}</div>
    </div>
  )
}

const CLAUDE_KEY = 'claude_api_key'

export default function Settings() {
  const location = useLocation()
  const { theme, toggle } = useTheme()
  const [hfConnected, setHfConnected] = useState(isHFConnected)
  const [hfLoading, setHfLoading] = useState(false)
  const [claudeKey, setClaudeKey] = useState(() => localStorage.getItem(CLAUDE_KEY) || '')
  const [claudeInput, setClaudeInput] = useState('')
  const [showClaudeInput, setShowClaudeInput] = useState(false)
  
  // API Keys

  const HIGGSFIELD_KEY = 'higgsfield_api_key'
  const [hfKey, setHfKey] = useState(() => localStorage.getItem(HIGGSFIELD_KEY) || '')
  const [hfInput, setHfInput] = useState('')
  const [showHfInput, setShowHfInput] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    if (params.get('connected') === '1') {
      setHfConnected(true)
    }
  }, [location.search])

  async function connectHiggsfield() {
    setHfLoading(true)
    try {
      await startHiggsfieldOAuthPopup()
      setHfConnected(true)
    } catch (e) {
      if (e.message !== 'cancelled') alert('Failed to connect Higgsfield: ' + e.message)
    } finally {
      setHfLoading(false)
    }
  }

  function disconnectHighgsfield() {
    if (!confirm('Disconnect your Higgsfield account?')) return
    disconnectHF()
    setHfConnected(false)
  }

  return (
    <div style={{ paddingTop: 'var(--nav-h)', minHeight: '100vh', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 640, margin: '0 auto', padding: '32px 24px' }}>
        <h1 className="font-editorial" style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-0.5px', marginBottom: 28 }}>Settings</h1>

        <Section title="Appearance">
          <div style={{ display: 'flex', gap: 10 }}>
            {(['light', 'dark']).map(val => {
              const on = theme === val
              return (
                <button key={val} onClick={e => { if (!on) toggle(e.clientX, e.clientY) }} style={{
                  flex: 1, padding: '14px 12px', borderRadius: 12, cursor: on ? 'default' : 'pointer',
                  border: `1.5px solid ${on ? '#D4AF70' : 'var(--border)'}`,
                  background: on ? 'rgba(212,175,112,0.09)' : 'var(--bg)',
                  color: on ? '#D4AF70' : 'var(--text-secondary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
                  fontWeight: 600, fontSize: 14, fontFamily: 'inherit',
                  transition: 'all 0.15s',
                  boxShadow: on ? '0 0 0 1px #D4AF7055' : 'none',
                }}>
                  {val === 'light' ? (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <circle cx="12" cy="12" r="5"/>
                      <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
                      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                      <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
                      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
                    </svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                    </svg>
                  )}
                  {val.charAt(0).toUpperCase() + val.slice(1)}
                </button>
              )
            })}
          </div>
        </Section>

        <Section title="AI Providers">
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 24, lineHeight: 1.6 }}>
            Configure your AI generation engines. You can toggle between them when creating content.
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

            <div>
              <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 8, color: 'var(--text-primary)' }}>Higgsfield Connection</label>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>
                Connect your Higgsfield account via OAuth or provide a custom API key.
              </p>
              
              <div style={{ marginBottom: 16 }}>
                {hfKey ? (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#34C759' }} />
                      <span style={{ fontSize: 13, fontWeight: 600, color: '#34C759' }}>API key saved</span>
                      <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>···{hfKey.slice(-4)}</span>
                    </div>
                    <button
                      onClick={() => { localStorage.removeItem(HIGGSFIELD_KEY); setHfKey(''); setHfInput(''); setShowHfInput(false) }}
                      style={{ padding: '7px 14px', borderRadius: 8, fontSize: 13, color: '#FF3B30', background: 'rgba(255,59,48,0.08)', border: '1px solid rgba(255,59,48,0.18)', fontWeight: 500 }}
                    >
                      Remove Key
                    </button>
                  </div>
                ) : showHfInput ? (
                  <div style={{ display: 'flex', gap: 8 }}>
                    <input
                      autoFocus
                      type="password"
                      value={hfInput}
                      onChange={e => setHfInput(e.target.value)}
                      placeholder="Higgsfield API Key..."
                      onKeyDown={e => {
                        if (e.key === 'Enter' && hfInput.trim()) {
                          const k = hfInput.trim()
                          localStorage.setItem(HIGGSFIELD_KEY, k)
                          setHfKey(k)
                          setHfInput('')
                          setShowHfInput(false)
                        }
                      }}
                      style={{ flex: 1, padding: '10px 14px', borderRadius: 8, border: '1.5px solid var(--border)', background: 'var(--bg)', fontSize: 14, color: 'var(--text-primary)', fontFamily: 'monospace' }}
                    />
                    <button
                      onClick={() => {
                        const k = hfInput.trim()
                        if (!k) return
                        localStorage.setItem(HIGGSFIELD_KEY, k)
                        setHfKey(k)
                        setHfInput('')
                        setShowHfInput(false)
                      }}
                      style={{ padding: '10px 18px', borderRadius: 8, fontSize: 14, fontWeight: 600, background: '#1D1D1F', color: '#fff', border: 'none', cursor: 'pointer' }}
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowHfInput(true)}
                    style={{ padding: '8px 16px', borderRadius: 6, fontSize: 13, fontWeight: 600, background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text-primary)', cursor: 'pointer' }}
                  >
                    Set Custom API Key
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>OR</span>
                {hfConnected ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#34C759' }} />
                      <span style={{ fontSize: 13, fontWeight: 600, color: '#34C759' }}>OAuth connected</span>
                    </div>
                    <button onClick={disconnectHighgsfield} style={{ padding: '5px 10px', borderRadius: 6, fontSize: 12, color: '#FF3B30', background: 'rgba(255,59,48,0.08)', border: '1px solid rgba(255,59,48,0.18)', fontWeight: 500 }}>
                      Disconnect
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={connectHiggsfield}
                    disabled={hfLoading}
                    style={{ padding: '8px 16px', borderRadius: 6, fontSize: 13, fontWeight: 600, background: '#1D1D1F', color: '#fff', display: 'flex', alignItems: 'center', gap: 8, opacity: hfLoading ? 0.6 : 1, border: 'none', cursor: 'pointer' }}
                  >
                    {hfLoading ? 'Connecting…' : 'Login via Browser'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </Section>

        <Section title="OpenRouter (Claude AI)">
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>
            Add your <strong>OpenRouter</strong> API key to enable Claude Sonnet 5 backstory analysis. Get your key at <a href="https://openrouter.ai/keys" target="_blank" rel="noopener noreferrer" style={{ color: '#D4AF70' }}>openrouter.ai/keys</a>.
          </p>
          {claudeKey ? (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#34C759' }} />
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#34C759' }}>OpenRouter connected</span>
                  <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>···{claudeKey.slice(-4)}</span>
                </div>
                <button
                  onClick={() => { localStorage.removeItem(CLAUDE_KEY); setClaudeKey(''); setClaudeInput(''); setShowClaudeInput(false) }}
                  style={{ padding: '7px 14px', borderRadius: 8, fontSize: 13, color: '#FF3B30', background: 'rgba(255,59,48,0.08)', border: '1px solid rgba(255,59,48,0.18)', fontWeight: 500 }}
                >
                  Remove
                </button>
              </div>
            </div>
          ) : showClaudeInput ? (
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                autoFocus
                type="password"
                value={claudeInput}
                onChange={e => setClaudeInput(e.target.value)}
                placeholder="sk-or-v1-..."
                onKeyDown={e => {
                  if (e.key === 'Enter' && claudeInput.trim()) {
                    const k = claudeInput.trim()
                    localStorage.setItem(CLAUDE_KEY, k)
                    setClaudeKey(k)
                    setClaudeInput('')
                    setShowClaudeInput(false)
                  }
                }}
                style={{ flex: 1, padding: '10px 14px', borderRadius: 8, border: '1.5px solid var(--border)', background: 'var(--bg)', fontSize: 14, color: 'var(--text-primary)', fontFamily: 'monospace' }}
              />
              <button
                onClick={() => {
                  const k = claudeInput.trim()
                  if (!k) return
                  localStorage.setItem(CLAUDE_KEY, k)
                  setClaudeKey(k)
                  setClaudeInput('')
                  setShowClaudeInput(false)
                }}
                style={{ padding: '10px 18px', borderRadius: 8, fontSize: 14, fontWeight: 600, background: '#1D1D1F', color: '#fff', border: 'none', cursor: 'pointer' }}
              >
                Save
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowClaudeInput(true)}
              style={{ padding: '10px 20px', borderRadius: 8, fontSize: 14, fontWeight: 600, background: '#1D1D1F', color: '#fff', border: 'none', cursor: 'pointer' }}
            >
              Add API Key
            </button>
          )}
        </Section>
      </div>
    </div>
  )
}
