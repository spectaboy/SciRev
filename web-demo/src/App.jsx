import { useState } from 'react'
import Sidebar from './components/Sidebar'
import ManuscriptPanel from './components/ManuscriptPanel'
import ReviewPanel from './components/ReviewPanel'

export default function App() {
  const [activeSection, setActiveSection] = useState(null) // paragraph index being commented on
  const [comments, setComments] = useState([])
  const [verdict, setVerdict] = useState(null) // 'accept' | 'minor' | 'major' | 'reject'

  const addComment = (paragraphIdx, text, type = 'comment') => {
    setComments(prev => [
      ...prev,
      {
        id: Date.now(),
        paragraphIdx,
        text,
        type, // 'comment' | 'suggestion' | 'issue'
        author: 'Dr. Wagdi Almishri',
        timestamp: new Date(),
        replies: [],
      },
    ])
    setActiveSection(null)
  }

  const addReply = (commentId, text, author = 'Dr. Sarah Chen (Author)') => {
    setComments(prev =>
      prev.map(c =>
        c.id === commentId
          ? { ...c, replies: [...c.replies, { id: Date.now(), text, author, timestamp: new Date() }] }
          : c,
      ),
    )
  }

  return (
    <div style={styles.layout}>
      <Sidebar />
      <div style={styles.main}>
        <TopBar verdict={verdict} />
        <div style={styles.panels}>
          <ManuscriptPanel
            activeSection={activeSection}
            setActiveSection={setActiveSection}
            comments={comments}
          />
          <ReviewPanel
            comments={comments}
            addComment={addComment}
            addReply={addReply}
            activeSection={activeSection}
            setActiveSection={setActiveSection}
            verdict={verdict}
            setVerdict={setVerdict}
          />
        </div>
      </div>
    </div>
  )
}

function TopBar({ verdict }) {
  const statusColor = verdict
    ? verdict === 'accept' ? 'var(--success)'
    : verdict === 'minor' ? 'var(--warning)'
    : verdict === 'major' ? 'var(--warning)'
    : 'var(--danger)'
    : 'var(--text-muted)'

  const statusText = verdict
    ? verdict === 'accept' ? 'Accept'
    : verdict === 'minor' ? 'Minor Revisions'
    : verdict === 'major' ? 'Major Revisions'
    : 'Reject'
    : 'In Review'

  return (
    <div style={styles.topBar}>
      <div style={styles.topLeft}>
        <span style={styles.topLabel}>MANUSCRIPT REVIEW</span>
        <span style={styles.topId}>SR-2024-0847</span>
      </div>
      <div style={styles.topCenter}>
        <div style={{ ...styles.statusPill, borderColor: statusColor }}>
          <div style={{ ...styles.statusDot, background: statusColor }} />
          <span style={{ ...styles.statusText, color: statusColor }}>{statusText}</span>
        </div>
      </div>
      <div style={styles.topRight}>
        <span style={styles.topDeadline}>Due in 12 days</span>
      </div>
    </div>
  )
}

const styles = {
  layout: {
    display: 'flex',
    height: '100vh',
    overflow: 'hidden',
  },
  main: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  topBar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 24px',
    borderBottom: '1px solid var(--card-border)',
    background: 'var(--bg-elevated)',
    flexShrink: 0,
  },
  topLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  topLabel: {
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 1.5,
    color: 'var(--text-muted)',
  },
  topId: {
    fontSize: 13,
    fontWeight: 600,
    color: 'var(--purple-light)',
    background: 'var(--purple-glow)',
    padding: '2px 10px',
    borderRadius: 6,
  },
  topCenter: {
    display: 'flex',
    alignItems: 'center',
  },
  statusPill: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '4px 14px',
    borderRadius: 999,
    border: '1px solid',
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: '50%',
  },
  statusText: {
    fontSize: 13,
    fontWeight: 600,
  },
  topRight: {
    display: 'flex',
    alignItems: 'center',
  },
  topDeadline: {
    fontSize: 13,
    color: 'var(--text-muted)',
    fontWeight: 500,
  },
  panels: {
    display: 'flex',
    flex: 1,
    overflow: 'hidden',
  },
}
