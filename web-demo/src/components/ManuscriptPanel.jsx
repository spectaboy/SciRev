import { MessageSquare, AlertTriangle, Lightbulb } from 'lucide-react'
import { MANUSCRIPT } from '../data/manuscript'

export default function ManuscriptPanel({ activeSection, setActiveSection, comments }) {
  const commentsByParagraph = {}
  comments.forEach(c => {
    if (!commentsByParagraph[c.paragraphIdx]) commentsByParagraph[c.paragraphIdx] = []
    commentsByParagraph[c.paragraphIdx].push(c)
  })

  return (
    <div style={styles.panel}>
      <div style={styles.scroll}>
        {/* Paper header */}
        <div style={styles.paperHeader}>
          <div style={styles.journalTag}>Nature Immunology</div>
          <h1 style={styles.title}>{MANUSCRIPT.title}</h1>
          <p style={styles.authors}>{MANUSCRIPT.authors}</p>
          <div style={styles.metaRow}>
            <span style={styles.metaItem}>Submitted: {MANUSCRIPT.submitted}</span>
            <span style={styles.metaDot} />
            <span style={styles.metaItem}>{MANUSCRIPT.wordCount.toLocaleString()} words</span>
            <span style={styles.metaDot} />
            <span style={styles.metaItem}>{MANUSCRIPT.figures} figures</span>
          </div>
        </div>

        {/* Sections */}
        {MANUSCRIPT.sections.map((section, si) => (
          <div key={si} style={styles.section}>
            <h2 style={styles.sectionTitle}>{section.title}</h2>
            {section.paragraphs.map((para, pi) => {
              const globalIdx = getGlobalIdx(si, pi)
              const paraComments = commentsByParagraph[globalIdx] || []
              const isActive = activeSection === globalIdx
              const hasComments = paraComments.length > 0

              return (
                <div
                  key={pi}
                  style={{
                    ...styles.paragraph,
                    ...(isActive ? styles.paragraphActive : {}),
                    ...(hasComments ? styles.paragraphCommented : {}),
                  }}
                  onClick={() => setActiveSection(isActive ? null : globalIdx)}
                >
                  <p style={styles.paraText}>{para}</p>
                  {/* Comment indicator */}
                  <div style={styles.paraActions}>
                    {hasComments && (
                      <div style={styles.commentCount}>
                        <MessageSquare size={12} />
                        <span>{paraComments.length}</span>
                      </div>
                    )}
                    {!hasComments && (
                      <div style={styles.addComment}>
                        <MessageSquare size={12} />
                      </div>
                    )}
                  </div>

                  {/* Inline highlight markers for comments */}
                  {hasComments && (
                    <div style={styles.commentStrip}>
                      {paraComments.map(c => (
                        <div
                          key={c.id}
                          style={{
                            ...styles.stripDot,
                            background:
                              c.type === 'issue' ? 'var(--danger)' :
                              c.type === 'suggestion' ? 'var(--warning)' :
                              'var(--purple)',
                          }}
                          title={c.text}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

// Flatten paragraph indices across sections
function getGlobalIdx(sectionIdx, paraIdx) {
  let idx = 0
  for (let s = 0; s < sectionIdx; s++) {
    idx += MANUSCRIPT.sections[s].paragraphs.length
  }
  return idx + paraIdx
}

const styles = {
  panel: {
    flex: 1,
    borderRight: '1px solid var(--card-border)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    minWidth: 0,
  },
  scroll: {
    flex: 1,
    overflow: 'auto',
    padding: '32px 48px 80px',
    maxWidth: 780,
    margin: '0 auto',
    width: '100%',
  },
  paperHeader: {
    marginBottom: 40,
    paddingBottom: 32,
    borderBottom: '1px solid var(--card-border)',
  },
  journalTag: {
    display: 'inline-block',
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: 'var(--purple)',
    background: 'var(--purple-glow)',
    padding: '4px 10px',
    borderRadius: 4,
    marginBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: 700,
    lineHeight: 1.3,
    color: 'var(--text)',
    marginBottom: 12,
    letterSpacing: -0.3,
  },
  authors: {
    fontSize: 14,
    color: 'var(--text-secondary)',
    marginBottom: 12,
    lineHeight: 1.6,
  },
  metaRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  metaItem: {
    fontSize: 12,
    color: 'var(--text-muted)',
  },
  metaDot: {
    width: 3,
    height: 3,
    borderRadius: '50%',
    background: 'var(--text-dim)',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: 'var(--text)',
    marginBottom: 16,
    letterSpacing: -0.2,
  },
  paragraph: {
    position: 'relative',
    padding: '8px 12px',
    marginBottom: 4,
    borderRadius: 6,
    cursor: 'pointer',
    borderLeft: '3px solid transparent',
    transition: 'all 0.15s ease',
  },
  paragraphActive: {
    background: 'rgba(139, 92, 246, 0.06)',
    borderLeftColor: 'var(--purple)',
  },
  paragraphCommented: {
    borderLeftColor: 'var(--purple-border)',
  },
  paraText: {
    fontSize: 15,
    lineHeight: 1.75,
    color: 'var(--text-secondary)',
  },
  paraActions: {
    position: 'absolute',
    right: -40,
    top: 8,
    opacity: 0.4,
    transition: 'opacity 0.15s',
  },
  addComment: {
    color: 'var(--text-muted)',
    cursor: 'pointer',
  },
  commentCount: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    color: 'var(--purple)',
    fontSize: 12,
    fontWeight: 600,
  },
  commentStrip: {
    position: 'absolute',
    left: -1,
    top: 0,
    bottom: 0,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: 4,
  },
  stripDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginLeft: -4,
  },
}
