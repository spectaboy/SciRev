import { FileText, MessageSquare, CheckCircle, Settings, BarChart3, Users, LogOut } from 'lucide-react'

export default function Sidebar() {
  return (
    <div style={styles.sidebar}>
      {/* Logo */}
      <div style={styles.logo}>
        <span style={styles.logoSci}>Sci</span>
        <span style={styles.logoRev}>Rev</span>
      </div>

      <div style={styles.nav}>
        <NavItem icon={<FileText size={18} />} label="Manuscript" active />
        <NavItem icon={<MessageSquare size={18} />} label="Discussion" badge={3} />
        <NavItem icon={<CheckCircle size={18} />} label="Checklist" />
        <NavItem icon={<BarChart3 size={18} />} label="Quality" />
        <NavItem icon={<Users size={18} />} label="Reviewers" />
      </div>

      <div style={styles.bottom}>
        <NavItem icon={<Settings size={18} />} label="Settings" />
        <div style={styles.divider} />
        <div style={styles.profile}>
          <div style={styles.avatar}>WA</div>
          <div style={styles.profileInfo}>
            <span style={styles.profileName}>Dr. Almishri</span>
            <span style={styles.profileRole}>Reviewer</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function NavItem({ icon, label, active, badge }) {
  return (
    <div style={{ ...styles.navItem, ...(active ? styles.navActive : {}) }}>
      <span style={{ color: active ? 'var(--purple)' : 'var(--text-muted)' }}>{icon}</span>
      <span style={{ ...styles.navLabel, color: active ? 'var(--text)' : 'var(--text-muted)' }}>{label}</span>
      {badge && <span style={styles.badge}>{badge}</span>}
    </div>
  )
}

const styles = {
  sidebar: {
    width: 220,
    background: 'var(--bg-elevated)',
    borderRight: '1px solid var(--card-border)',
    display: 'flex',
    flexDirection: 'column',
    flexShrink: 0,
  },
  logo: {
    padding: '20px 20px 24px',
    display: 'flex',
    alignItems: 'baseline',
  },
  logoSci: {
    fontSize: 22,
    fontWeight: 800,
    color: 'var(--purple)',
    letterSpacing: -0.5,
  },
  logoRev: {
    fontSize: 22,
    fontWeight: 800,
    color: 'var(--white)',
    letterSpacing: -0.5,
  },
  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    padding: '0 8px',
    flex: 1,
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '10px 12px',
    borderRadius: 8,
    cursor: 'pointer',
    transition: 'background 0.15s',
    position: 'relative',
  },
  navActive: {
    background: 'var(--purple-glow)',
  },
  navLabel: {
    fontSize: 13,
    fontWeight: 500,
    flex: 1,
  },
  badge: {
    background: 'var(--purple)',
    color: '#fff',
    fontSize: 11,
    fontWeight: 700,
    width: 20,
    height: 20,
    borderRadius: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottom: {
    padding: '0 8px 16px',
  },
  divider: {
    height: 1,
    background: 'var(--card-border)',
    margin: '8px 12px 12px',
  },
  profile: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '8px 12px',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    background: 'var(--purple-glow)',
    border: '1.5px solid var(--purple-border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 12,
    fontWeight: 700,
    color: 'var(--purple)',
  },
  profileInfo: {
    display: 'flex',
    flexDirection: 'column',
  },
  profileName: {
    fontSize: 13,
    fontWeight: 600,
    color: 'var(--text)',
  },
  profileRole: {
    fontSize: 11,
    color: 'var(--text-muted)',
  },
}
