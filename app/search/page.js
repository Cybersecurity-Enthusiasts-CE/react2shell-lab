'use client'
import { useState, useRef } from 'react'
import Sidebar from '../../components/Sidebar'
import { searchLogs } from '../../actions/searchLogs'

const CHEATSHEET = [
  { payload: 'error',                    desc: 'Normal search — returns log results' },
  { payload: 'warning',                  desc: 'Normal search — returns warnings' },
  { payload: 'error"; id #',             desc: 'Inject: get current user identity' },
  { payload: 'error"; whoami #',         desc: 'Inject: confirm www-data context' },
  { payload: 'error"; ls / #',           desc: 'Inject: list filesystem root' },
  { payload: 'error"; uname -a #',       desc: 'Inject: kernel / OS info' },
  { payload: 'error"; cat /etc/passwd #',desc: 'Inject: dump system users' },
  { payload: 'error"; env #',            desc: 'Inject: dump environment (secrets!)' },
  { payload: 'error"; ps aux #',         desc: 'Inject: running processes' },
  { payload: 'error"; hostname #',       desc: 'Inject: server hostname' },
]

export default function SearchPage() {
  const [query, setQuery]     = useState('')
  const [result, setResult]   = useState(null)
  const [loading, setLoading] = useState(false)
  const [history, setHistory] = useState([])
  const inputRef = useRef(null)

  async function handleSearch(e) {
    e?.preventDefault()
    if (!query.trim()) return
    setLoading(true)
    setResult(null)

    const fd = new FormData()
    fd.append('query', query)
    const res = await searchLogs(fd)

    setResult({ query, ...res })
    setHistory(h => [{ query, type: res.type }, ...h].slice(0, 10))
    setLoading(false)
  }

  function usePayload(payload) {
    setQuery(payload)
    setResult(null)
    inputRef.current?.focus()
  }

  const isInjection = result?.type === 'injection'

  return (
    <div className="layout">
      <Sidebar />
      <div className="main">
        <div className="topbar">
          <span className="topbar-title">Log Search</span>
          <div className="topbar-actions">
            <span style={{fontSize:12,color:'var(--text2)'}}>
              Engine: <code style={{color:'var(--orange)'}}>grep</code> — no sanitization
            </span>
          </div>
        </div>

        <div className="page-content">

          {/* Warning banner */}
          <div className="alert alert-warning mb-20">
            <span>⚠️</span>
            <div>
              <strong>Developer Note (internal):</strong> Log search passes user input directly to the shell grep utility.
              Input sanitization is on the roadmap — <em>do not expose this feature to untrusted users.</em>
            </div>
          </div>

          <div className="grid-2" style={{gap:24, alignItems:'flex-start'}}>

            {/* Left: search panel */}
            <div style={{display:'flex',flexDirection:'column',gap:16}}>

              <div className="card">
                <div className="card-header">
                  <div>
                    <div className="card-title">Search Application Logs</div>
                    <div className="card-subtitle">Query across all pipeline log files</div>
                  </div>
                </div>

                <form onSubmit={handleSearch}>
                  <div className="input-group mb-12">
                    <label className="input-label">Search query</label>
                    <input
                      ref={inputRef}
                      className="input mono"
                      value={query}
                      onChange={e => setQuery(e.target.value)}
                      placeholder='e.g. error  or  error"; id #'
                      spellCheck={false}
                      autoComplete="off"
                    />
                  </div>
                  <button type="submit" className="btn btn-primary w-full" style={{justifyContent:'center'}} disabled={loading}>
                    {loading ? '⏳ Searching…' : '🔍 Run Search'}
                  </button>
                </form>
              </div>

              {/* Output terminal */}
              {(result || loading) && (
                <div>
                  {isInjection && (
                    <div style={{
                      padding:'8px 14px',
                      background:'rgba(248,81,73,0.1)',
                      border:'1px solid rgba(248,81,73,0.3)',
                      borderRadius:'6px 6px 0 0',
                      borderBottom:'none',
                      fontSize:12,
                      color:'var(--red)',
                      display:'flex',
                      alignItems:'center',
                      gap:8
                    }}>
                      🔴 <strong>INJECTION DETECTED</strong> — Server Action executed shell command
                    </div>
                  )}
                  <div className="terminal" style={{borderRadius: isInjection ? '0 0 8px 8px' : 8}}>
                    <div className="terminal-header">
                      <div className="terminal-dot" style={{background:'#f85149'}}/>
                      <div className="terminal-dot" style={{background:'#e3b341'}}/>
                      <div className="terminal-dot" style={{background:'#3fb950'}}/>
                      <span style={{marginLeft:8,fontSize:11,color:'var(--text2)'}}>
                        server action output — nexaflow-prod-1
                      </span>
                      {isInjection && (
                        <span style={{
                          marginLeft:'auto',
                          fontSize:10,
                          background:'var(--red)',
                          color:'white',
                          padding:'2px 8px',
                          borderRadius:4,
                          fontWeight:600
                        }}>RCE</span>
                      )}
                    </div>
                    <div className="terminal-body">
                      {loading ? (
                        <span className="t-gray">Running query…</span>
                      ) : (
                        <>
                          <span className="t-gray">$ grep -r "</span>
                          <span className="t-yellow">{result?.query}</span>
                          <span className="t-gray">" /var/log/nexaflow/{'\n'}</span>
                          {'\n'}
                          {isInjection ? (
                            <span className="t-green">{result.output}</span>
                          ) : result?.type === 'empty' ? (
                            <span className="t-gray">{result.output}</span>
                          ) : (
                            <span className="t-white">{result?.output}</span>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Query history */}
              {history.length > 0 && (
                <div className="card">
                  <div className="card-title mb-12">Query History</div>
                  {history.map((h,i) => (
                    <div
                      key={i}
                      style={{
                        display:'flex',alignItems:'center',gap:8,
                        padding:'7px 0',
                        borderBottom: i < history.length-1 ? '1px solid var(--border)' : 'none',
                        cursor:'pointer'
                      }}
                      onClick={() => usePayload(h.query)}
                    >
                      <span style={{
                        width:8,height:8,borderRadius:'50%',flexShrink:0,
                        background: h.type === 'injection' ? 'var(--red)' : h.type === 'normal' ? 'var(--green)' : 'var(--text3)'
                      }}/>
                      <code style={{fontSize:12,color:'var(--text2)',flex:1,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>
                        {h.query}
                      </code>
                      <span style={{fontSize:10,color:'var(--text3)'}}>{h.type}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right: attack cheatsheet */}
            <div className="card">
              <div className="card-header">
                <div>
                  <div className="card-title">🎯 Demo Payloads</div>
                  <div className="card-subtitle">Click to load into search box</div>
                </div>
              </div>
              <div style={{display:'flex',flexDirection:'column',gap:2}}>
                {CHEATSHEET.map((item, i) => (
                  <div
                    key={i}
                    onClick={() => usePayload(item.payload)}
                    style={{
                      padding:'10px 12px',
                      borderRadius:6,
                      cursor:'pointer',
                      transition:'background 0.12s',
                      borderLeft: item.payload.includes('"') ? '3px solid var(--red)' : '3px solid var(--green)',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background='rgba(255,255,255,0.04)'}
                    onMouseLeave={e => e.currentTarget.style.background='transparent'}
                  >
                    <code style={{
                      fontSize:12,
                      color: item.payload.includes('"') ? 'var(--red)' : 'var(--text)',
                      display:'block',
                      marginBottom:4
                    }}>
                      {item.payload}
                    </code>
                    <span style={{fontSize:11.5, color:'var(--text2)'}}>
                      {item.desc}
                    </span>
                  </div>
                ))}
              </div>

              <div style={{
                marginTop:20,
                padding:'12px 14px',
                background:'var(--bg3)',
                borderRadius:6,
                fontSize:12,
                color:'var(--text2)',
                lineHeight:1.8
              }}>
                <strong style={{color:'var(--text)'}}>Root cause</strong><br/>
                Next.js 14.0.3 Server Action passes <code style={{color:'var(--orange)'}}>FormData</code> input
                directly to <code style={{color:'var(--orange)'}}>child_process.exec()</code> without sanitization.
                The <code style={{color:'var(--red)'}}>";</code> closes the grep string,
                and <code style={{color:'var(--red)'}}>#</code> comments out the rest.
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
