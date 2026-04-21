export default function DashboardPage() {
  const pipelines = [
    { name: 'ETL — Sales Data Sync',      status: 'running', runs: 1482, success: '99.2%', last: '2 min ago' },
    { name: 'Slack → Jira Automation',    status: 'running', runs: 873,  success: '97.8%', last: '5 min ago' },
    { name: 'Invoice Parser & Router',    status: 'warning', runs: 341,  success: '84.1%', last: '12 min ago' },
    { name: 'Customer Onboarding Flow',   status: 'running', runs: 2201, success: '100%',  last: '1 min ago' },
    { name: 'Nightly DB Backup',          status: 'idle',    runs: 29,   success: '100%',  last: '8 hrs ago' },
    { name: 'Legacy API Sync (Deprecated)', status: 'error', runs: 14,   success: '21.4%', last: '3 hrs ago' },
  ]

  const statusBadge = s => {
    const map = { running: 'badge-green', warning: 'badge-orange', error: 'badge-red', idle: 'badge-blue' }
    return map[s] || 'badge-blue'
  }

  return (
    <>
      <div className="topbar">
        <span className="topbar-title">Dashboard</span>
        <div className="topbar-actions">
          <button className="btn btn-secondary">⬇ Export</button>
          <button className="btn btn-primary">+ New Pipeline</button>
        </div>
      </div>

      <div className="page-content">

        {/* Stats */}
        <div className="stats-grid mb-24">
          {[
            { label: 'Active Pipelines',  value: '24',     delta: '+3 this week',  dir: 'up' },
            { label: 'Tasks Executed',    value: '94,821', delta: '+12% vs last month', dir: 'up' },
            { label: 'Avg. Latency',      value: '183ms',  delta: '-8ms improved', dir: 'up' },
            { label: 'Error Rate',        value: '0.8%',   delta: '+0.2% today',   dir: 'down' },
          ].map(s => (
            <div className="stat-card" key={s.label}>
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">{s.value}</div>
              <div className={`stat-delta ${s.dir}`}>
                {s.dir === 'up' ? '↑' : '↓'} {s.delta}
              </div>
            </div>
          ))}
        </div>

        {/* Pipelines table */}
        <div className="card mb-24">
          <div className="card-header">
            <div>
              <div className="card-title">Active Pipelines</div>
              <div className="card-subtitle">All configured automation workflows</div>
            </div>
            <button className="btn btn-ghost" style={{fontSize:12}}>View all →</button>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Pipeline Name</th>
                  <th>Status</th>
                  <th>Total Runs</th>
                  <th>Success Rate</th>
                  <th>Last Run</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {pipelines.map(p => (
                  <tr key={p.name}>
                    <td style={{fontWeight:500}}>{p.name}</td>
                    <td><span className={`badge ${statusBadge(p.status)}`}>{p.status}</span></td>
                    <td className="mono">{p.runs.toLocaleString()}</td>
                    <td className="mono">{p.success}</td>
                    <td style={{color:'var(--text2)'}}>{p.last}</td>
                    <td><button className="btn btn-ghost" style={{padding:'4px 10px',fontSize:12}}>View</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent activity */}
        <div className="grid-2">
          <div className="card">
            <div className="card-header">
              <div className="card-title">Recent Events</div>
            </div>
            {[
              { icon:'✅', msg:'Pipeline "Sales Sync" completed', time:'2m ago' },
              { icon:'⚠️', msg:'Invoice Parser: 3 items failed validation', time:'12m ago' },
              { icon:'🔗', msg:'New integration connected: Stripe', time:'1h ago' },
              { icon:'👤', msg:'User maria@corp.io joined workspace', time:'2h ago' },
              { icon:'❌', msg:'Legacy API Sync: connection timeout', time:'3h ago' },
            ].map((e,i) => (
              <div key={i} style={{
                display:'flex', gap:12, alignItems:'flex-start',
                padding:'10px 0',
                borderBottom: i < 4 ? '1px solid var(--border)' : 'none'
              }}>
                <span style={{fontSize:15}}>{e.icon}</span>
                <div style={{flex:1}}>
                  <div style={{fontSize:13}}>{e.msg}</div>
                  <div style={{fontSize:11,color:'var(--text3)',marginTop:2}}>{e.time}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="card">
            <div className="card-header">
              <div className="card-title">System Health</div>
            </div>
            {[
              { label:'API Gateway',    pct:99, ok:true  },
              { label:'Queue Worker',   pct:100, ok:true },
              { label:'Database',       pct:98, ok:true  },
              { label:'Log Aggregator', pct:72, ok:false },
              { label:'Cache Layer',    pct:100, ok:true },
            ].map(s => (
              <div key={s.label} style={{marginBottom:16}}>
                <div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
                  <span style={{fontSize:13}}>{s.label}</span>
                  <span style={{
                    fontSize:12,fontFamily:'monospace',
                    color: s.ok ? 'var(--green)' : 'var(--orange)'
                  }}>{s.pct}%</span>
                </div>
                <div style={{height:4,background:'var(--bg3)',borderRadius:2}}>
                  <div style={{
                    height:'100%',
                    width:`${s.pct}%`,
                    background: s.ok ? 'var(--green)' : 'var(--orange)',
                    borderRadius:2,
                    transition:'width 0.5s'
                  }}/>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </>
  )
}
