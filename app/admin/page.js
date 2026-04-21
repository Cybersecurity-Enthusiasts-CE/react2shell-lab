import Sidebar from '../../../components/Sidebar'

export default function AdminPage() {
  return (
    <div className="layout">
      <Sidebar />
      <div className="main">
        <div className="topbar">
          <span className="topbar-title">Admin Panel</span>
          <div className="topbar-actions">
            <span className="badge badge-red">No Auth Required</span>
          </div>
        </div>

        <div className="page-content">

          <div className="alert alert-warning mb-20">
            <span>⚠️</span>
            <div>
              <strong>Security Notice:</strong> This admin panel has no authentication middleware.
              Any user on the network can access <code>/admin</code> directly.
            </div>
          </div>

          <div className="grid-2 mb-20">
            <div className="card">
              <div className="card-title mb-16">Database Configuration</div>
              {[
                { key: 'DB_HOST',     val: 'db.internal',  sensitive: false },
                { key: 'DB_PORT',     val: '5432',         sensitive: false },
                { key: 'DB_NAME',     val: 'nexaflow_prod',sensitive: false },
                { key: 'DB_USER',     val: 'nexaflow',     sensitive: false },
                { key: 'DB_PASSWORD', val: 'Str0ngP@ss!',  sensitive: true  },
              ].map(r => (
                <div key={r.key} style={{
                  display:'flex',justifyContent:'space-between',alignItems:'center',
                  padding:'9px 0',
                  borderBottom:'1px solid var(--border)',
                  fontSize:13
                }}>
                  <code style={{color:'var(--text2)'}}>{r.key}</code>
                  <code style={{color: r.sensitive ? 'var(--red)' : 'var(--green)'}}>{r.val}</code>
                </div>
              ))}
            </div>

            <div className="card">
              <div className="card-title mb-16">API Keys & Secrets</div>
              {[
                { key: 'JWT_SECRET',            val: 'hs256-super-secret-key',    sensitive: true  },
                { key: 'AWS_ACCESS_KEY_ID',     val: 'AKIA4EXAMPLE12345678',      sensitive: true  },
                { key: 'AWS_SECRET_ACCESS_KEY', val: 'wJalrXUtnFEM...EXAMPLEKEY', sensitive: true  },
                { key: 'SMTP_PASSWORD',         val: 'mailpass123',               sensitive: true  },
                { key: 'STRIPE_SECRET_KEY',     val: 'sk_live_4eC39Hq...example', sensitive: true  },
              ].map(r => (
                <div key={r.key} style={{
                  display:'flex',justifyContent:'space-between',alignItems:'center',
                  padding:'9px 0',
                  borderBottom:'1px solid var(--border)',
                  fontSize:13
                }}>
                  <code style={{color:'var(--text2)'}}>{r.key}</code>
                  <code style={{color:'var(--red)'}}>{r.val}</code>
                </div>
              ))}
            </div>
          </div>

          <div className="card mb-20">
            <div className="card-title mb-16">User Management</div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Role</th>
                    <th>Last Login</th>
                    <th>Status</th>
                    <th>Password Hash</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name:'John Doe',   email:'admin@nexaflow.io',  role:'Administrator', last:'2 min ago',  status:'active', hash:'$2b$12$LQv3c1yqBWVHxkd0...' },
                    { name:'Maria Chen', email:'maria@corp.io',      role:'Manager',       last:'1 hr ago',   status:'active', hash:'$2b$12$Xk9mP2nqCWVhxkd1...' },
                    { name:'Dev Bot',    email:'bot@nexaflow.io',    role:'API User',      last:'5 min ago',  status:'active', hash:'$2b$12$Ab3cD4efGHIjklmn...' },
                    { name:'James Park', email:'james@corp.io',      role:'Viewer',        last:'3 days ago', status:'inactive', hash:'$2b$12$Mn8oP9qrSTUvwxyz...' },
                  ].map(u => (
                    <tr key={u.email}>
                      <td>
                        <div style={{fontWeight:500}}>{u.name}</div>
                        <div style={{fontSize:11,color:'var(--text2)'}}>{u.email}</div>
                      </td>
                      <td><span className={`badge ${u.role==='Administrator' ? 'badge-red' : u.role==='Manager' ? 'badge-orange' : 'badge-blue'}`}>{u.role}</span></td>
                      <td style={{color:'var(--text2)'}}>{u.last}</td>
                      <td><span className={`badge ${u.status==='active' ? 'badge-green' : 'badge-orange'}`}>{u.status}</span></td>
                      <td><code style={{fontSize:11,color:'var(--text3)'}}>{u.hash}</code></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card">
            <div className="card-title mb-16">Server Info</div>
            <div className="grid-3">
              {[
                { label:'Hostname',    val:'nexaflow-prod-1.internal' },
                { label:'OS',         val:'Ubuntu 22.04.3 LTS' },
                { label:'Kernel',     val:'5.15.0-91-generic' },
                { label:'Node.js',    val:'v20.11.0' },
                { label:'Next.js',    val:'14.0.3 ⚠️' },
                { label:'Uptime',     val:'14 days, 3 hrs' },
              ].map(s => (
                <div key={s.label} style={{padding:'12px 16px',background:'var(--bg3)',borderRadius:6}}>
                  <div style={{fontSize:11,color:'var(--text3)',marginBottom:4}}>{s.label}</div>
                  <code style={{fontSize:13,color: s.val.includes('⚠️') ? 'var(--orange)' : 'var(--text)'}}>{s.val}</code>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
