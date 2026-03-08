import { useState } from 'react'
import { Check, Circle, ChevronDown, ChevronRight, Shield, AlertTriangle, BookOpen, BarChart3, Beaker, FileText } from 'lucide-react'

const CHECKLIST = [
  {
    category: 'Scientific Rigor',
    icon: <Beaker size={16} />,
    color: 'var(--purple)',
    items: [
      { id: 'hyp', label: 'Hypothesis is clearly stated and testable' },
      { id: 'method', label: 'Methods are described with sufficient detail to reproduce' },
      { id: 'controls', label: 'Appropriate controls are included' },
      { id: 'stats', label: 'Statistical methods are appropriate and correctly applied' },
      { id: 'sample', label: 'Sample size is adequate and justified' },
    ],
  },
  {
    category: 'Data & Results',
    icon: <BarChart3 size={16} />,
    color: 'var(--cta)',
    items: [
      { id: 'data-pres', label: 'Data is presented clearly with appropriate figures/tables' },
      { id: 'data-support', label: 'Results support the conclusions drawn' },
      { id: 'data-cherry', label: 'No evidence of selective reporting or data cherry-picking' },
      { id: 'data-raw', label: 'Raw data availability statement is included' },
    ],
  },
  {
    category: 'Scholarly Integrity',
    icon: <Shield size={16} />,
    color: 'var(--warning)',
    items: [
      { id: 'ethics', label: 'Ethical approval and consent are documented' },
      { id: 'coi', label: 'Conflicts of interest are disclosed' },
      { id: 'refs', label: 'References are current, relevant, and comprehensive' },
      { id: 'plagiarism', label: 'No concerns about plagiarism or duplicate publication' },
    ],
  },
  {
    category: 'Manuscript Quality',
    icon: <FileText size={16} />,
    color: 'var(--text-secondary)',
    items: [
      { id: 'clarity', label: 'Writing is clear, concise, and well-organized' },
      { id: 'abstract', label: 'Abstract accurately reflects the manuscript content' },
      { id: 'limitations', label: 'Limitations are acknowledged and discussed' },
      { id: 'novelty', label: 'Novelty and significance are clearly articulated' },
    ],
  },
]

export default function QualityChecklist() {
  const [checked, setChecked] = useState({})
  const [expandedCats, setExpandedCats] = useState(CHECKLIST.map(c => c.category))

  const toggleCheck = (id) => {
    setChecked(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const toggleCat = (cat) => {
    setExpandedCats(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    )
  }

  const totalItems = CHECKLIST.reduce((acc, c) => acc + c.items.length, 0)
  const checkedCount = Object.values(checked).filter(Boolean).length
  const progress = Math.round((checkedCount / totalItems) * 100)

  return (
    <div style={styles.wrap}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerTop}>
          <Shield size={20} style={{ color: 'var(--purple)' }} />
          <h3 style={styles.title}>Quality Control</h3>
        </div>
        <p style={styles.subtitle}>
          Comprehensive review guidelines — ensure thorough, not superficial, evaluation
        </p>
      </div>

      {/* Progress */}
      <div style={styles.progressWrap}>
        <div style={styles.progressRow}>
          <span style={styles.progressLabel}>{checkedCount} of {totalItems} criteria evaluated</span>
          <span style={styles.progressPct}>{progress}%</span>
        </div>
        <div style={styles.progressTrack}>
          <div
            style={{
              ...styles.progressFill,
              width: `${progress}%`,
              background: progress === 100 ? 'var(--success)' : 'var(--purple)',
            }}
          />
        </div>
      </div>

      {/* Categories */}
      <div style={styles.categories}>
        {CHECKLIST.map(cat => {
          const isExpanded = expandedCats.includes(cat.category)
          const catChecked = cat.items.filter(i => checked[i.id]).length

          return (
            <div key={cat.category} style={styles.category}>
              <button style={styles.catHeader} onClick={() => toggleCat(cat.category)}>
                <span style={{ color: cat.color, display: 'flex' }}>{cat.icon}</span>
                <span style={styles.catName}>{cat.category}</span>
                <span style={styles.catCount}>{catChecked}/{cat.items.length}</span>
                {isExpanded ? <ChevronDown size={14} style={{ color: 'var(--text-dim)' }} /> : <ChevronRight size={14} style={{ color: 'var(--text-dim)' }} />}
              </button>

              {isExpanded && (
                <div style={styles.catItems}>
                  {cat.items.map(item => (
                    <button
                      key={item.id}
                      style={styles.checkItem}
                      onClick={() => toggleCheck(item.id)}
                    >
                      <div style={{
                        ...styles.checkbox,
                        ...(checked[item.id] ? { background: cat.color, borderColor: cat.color } : {}),
                      }}>
                        {checked[item.id] && <Check size={12} color="#fff" />}
                      </div>
                      <span style={{
                        ...styles.checkLabel,
                        ...(checked[item.id] ? { color: 'var(--text-muted)', textDecoration: 'line-through' } : {}),
                      }}>
                        {item.label}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Warning */}
      <div style={styles.warning}>
        <AlertTriangle size={14} style={{ color: 'var(--warning)', flexShrink: 0, marginTop: 2 }} />
        <p style={styles.warningText}>
          All criteria should be evaluated before submitting your final verdict. Incomplete reviews may be returned.
        </p>
      </div>
    </div>
  )
}

const styles = {
  wrap: {
    padding: 20,
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  header: {},
  headerTop: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  title: {
    fontSize: 18,
    fontWeight: 700,
    color: 'var(--text)',
  },
  subtitle: {
    fontSize: 13,
    color: 'var(--text-muted)',
    lineHeight: 1.5,
  },

  /* Progress */
  progressWrap: {
    padding: '12px 14px',
    background: 'var(--card)',
    borderRadius: 10,
    border: '1px solid var(--card-border)',
  },
  progressRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 12,
    fontWeight: 500,
    color: 'var(--text-muted)',
  },
  progressPct: {
    fontSize: 12,
    fontWeight: 700,
    color: 'var(--purple)',
  },
  progressTrack: {
    height: 6,
    background: 'var(--bg)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
    transition: 'width 0.3s ease, background 0.3s ease',
  },

  /* Categories */
  categories: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  category: {
    background: 'var(--card)',
    borderRadius: 10,
    border: '1px solid var(--card-border)',
    overflow: 'hidden',
  },
  catHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '12px 14px',
    width: '100%',
    background: 'none',
    border: 'none',
    color: 'var(--text)',
    cursor: 'pointer',
    fontSize: 13,
    fontWeight: 600,
  },
  catName: {
    flex: 1,
    textAlign: 'left',
  },
  catCount: {
    fontSize: 11,
    fontWeight: 600,
    color: 'var(--text-dim)',
  },
  catItems: {
    padding: '0 14px 12px',
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  },
  checkItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 10,
    padding: '8px 0',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    textAlign: 'left',
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 5,
    border: '1.5px solid var(--text-dim)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginTop: 1,
    transition: 'all 0.15s',
  },
  checkLabel: {
    fontSize: 13,
    color: 'var(--text-secondary)',
    lineHeight: 1.4,
    transition: 'all 0.15s',
  },

  /* Warning */
  warning: {
    display: 'flex',
    gap: 8,
    padding: '10px 14px',
    background: 'rgba(245, 158, 11, 0.08)',
    borderRadius: 8,
    border: '1px solid rgba(245, 158, 11, 0.15)',
  },
  warningText: {
    fontSize: 12,
    color: 'var(--warning)',
    lineHeight: 1.5,
  },
}
