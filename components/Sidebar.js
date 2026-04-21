'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Sidebar() {
  const path = usePathname()

  const nav = [
    {
      section: 'Overview',
      items: [
        { href: '/dashboard', icon: '⬛', label: 'Dashboard' },
        { href: '/search',    icon: '🔍', label: 'Log Search' },
      ]
    },
    {
      section: 'Manage',
      items: [
        { href: '/dashboard/pipelines', icon: '⚡', label: 'Pipelines' },
        { href: '/dashboard/integrations', icon: '🔗', label: 'Integrations' },
        { href: '/dashboard/team',   icon: '👥', label: 'Team' },
      ]
    },
    {
      section: 'System',
      items: [
        { href: '/admin',    icon: '🛡️', label: 'Admin Panel', badge: true },
        { href: '/dashboard/settings', icon: '⚙️', label: 'Settings' },
      ]
    }
  ]

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">N</div>
        <div className="logo-text">Nexa<span>Flow</span></div>
      </div>

      <nav className="sidebar-nav">
        {nav.map(group => (
          <div className="nav-section" key={group.section}>
            <div className="nav-section-label">{group.section}</div>
            {group.items.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-item ${path === item.href ? 'active' : ''}`}
              >
                <span className="icon">{item.icon}</span>
                {item.label}
                {item.badge && <span className="badge">!</span>}
              </Link>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-user">
        <div className="avatar">JD</div>
        <div className="user-info">
          <div className="user-name">John Doe</div>
          <div className="user-role">Administrator</div>
        </div>
      </div>
    </aside>
  )
}
