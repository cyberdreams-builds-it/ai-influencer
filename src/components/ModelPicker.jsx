import { MODELS } from '../utils/modelPicker'

// ── Provider icon components ────────────────────────────────────
function ProviderIcon({ provider, version, size = 36 }) {
  if (provider === 'banana') return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <div style={{ width: size, height: size, borderRadius: size * 0.28, background: '#1A1D2E', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.53, lineHeight: 1 }}>🍌</div>
      <div style={{ position: 'absolute', bottom: -3, right: -5, background: '#C4973A', color: '#0D0F1A', fontSize: 8, fontWeight: 800, padding: '1px 5px', borderRadius: 6, lineHeight: 1.6, whiteSpace: 'nowrap', boxShadow: '0 1px 3px rgba(0,0,0,0.4)' }}>{version}</div>
    </div>
  )
  if (provider === 'openai') return (
    <div style={{ width: size, height: size, borderRadius: size * 0.28, background: 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <svg width={size * 0.47} height={size * 0.47} viewBox="0 0 24 24" fill="currentColor" style={{ color: 'var(--text-primary)' }}>
        <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"/>
      </svg>
    </div>
  )
  return <img src="/hf-icon.png" alt="" style={{ width: size, height: size, borderRadius: size * 0.28, display: 'block', flexShrink: 0 }} />
}

/**
 * ModelPicker — reusable generation engine selector.
 *
 * Props:
 *   value       {string}   — selected model id
 *   onChange    {function} — (id) => void
 *   mode        {'full'|'compact'} — 'full' = 2×2 card grid (Create screen)
 *                                    'compact' = horizontal pill row (drawers/sidebars)
 *   disableRefs {bool}     — when true, soul_2 is disabled with an explanation
 *   style       {object}   — additional wrapper styles
 */
export default function ModelPicker({ value, onChange, mode = 'compact', disableRefs = false, style }) {
  if (mode === 'full') {
    return (
      <div style={style}>
        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: 10 }}>
          Generation Engine
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {MODELS.map(m => {
            const on = value === m.id
            const blocked = m.id === 'soul_2' && disableRefs
            return (
              <button
                key={m.id}
                onClick={() => !blocked && onChange(m.id)}
                style={{
                  padding: '12px 14px', borderRadius: 12, textAlign: 'left', position: 'relative',
                  cursor: blocked ? 'not-allowed' : 'pointer',
                  opacity: blocked ? 0.45 : 1,
                  border: `1.5px solid ${blocked ? 'rgba(255,59,48,0.25)' : on ? '#D4AF70' : 'var(--border)'}`,
                  background: blocked ? 'rgba(255,59,48,0.05)' : on ? 'rgba(212,175,112,0.10)' : 'var(--bg-tertiary)',
                  boxShadow: on && !blocked ? '0 0 0 1px rgba(212,175,112,0.18), 0 2px 12px rgba(212,175,112,0.08)' : 'none',
                  display: 'flex', alignItems: 'flex-start', gap: 11, transition: 'all 0.15s',
                }}
              >
                <ProviderIcon provider={m.provider} version={m.version} size={36} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: blocked ? '#FF3B30' : on ? '#D4AF70' : 'var(--text-primary)', marginBottom: 4, lineHeight: 1.2 }}>
                    {m.name}
                  </div>
                  {blocked
                    ? <div style={{ fontSize: 10.5, color: '#FF3B30', fontWeight: 600, lineHeight: 1.3 }}>Not compatible with references</div>
                    : <div style={{ fontSize: 10.5, color: 'var(--text-tertiary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{m.desc}</div>
                  }
                </div>
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  // ── Compact mode — horizontal pill row ─────────────────────────
  return (
    <div style={style}>
      <div style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.55px', marginBottom: 7 }}>
        Generation Engine
      </div>
      <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
        {MODELS.map(m => {
          const on = value === m.id
          const blocked = m.id === 'soul_2' && disableRefs
          return (
            <button
              key={m.id}
              title={blocked ? 'Not compatible with reference images' : m.desc}
              onClick={() => !blocked && onChange(m.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '5px 10px', borderRadius: 20,
                cursor: blocked ? 'not-allowed' : 'pointer',
                opacity: blocked ? 0.4 : 1,
                border: `1.5px solid ${on && !blocked ? '#D4AF70' : 'var(--border)'}`,
                background: on && !blocked ? 'rgba(212,175,112,0.12)' : 'var(--bg-tertiary)',
                transition: 'all 0.13s',
                whiteSpace: 'nowrap',
              }}
            >
              <ProviderIcon provider={m.provider} version={m.version} size={18} />
              <span style={{ fontSize: 11, fontWeight: 700, color: on && !blocked ? '#D4AF70' : 'var(--text-secondary)' }}>
                {m.name}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
