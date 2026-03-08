import { useState } from 'react'
import { Send, AlertTriangle, Lightbulb, MessageSquare, CheckCircle2, XCircle, AlertCircle, ChevronDown, ChevronUp, Shield } from 'lucide-react'
import QualityChecklist from './QualityChecklist'

export default function ReviewPanel({ comments, addComment, addReply, activeSection, setActiveSection, verdict, setVerdict }) {
  const [tab, setTab] = useState('review') // 'review' | 'quality' | 'verdict'
  const [newComment, setNewComment] = useState('')
  const [commentType, setCommentType] = useState('comment')

  const handleSubmitComment = () => {
    if (!newComment.trim() || activeSection === null) return
    addComment(activeSection, newComment.trim(), commentType)
    setNewComment('')
    setCommentType('comment')
  }

  return (
    <div style={styles.panel}>
      {/* Tabs */}
      <div style={styles.tabs}>
        <Tab label="Review" active={tab === 'review'} onClick={() => setTab('review')} count={comments.length} />
        <Tab label="Quality" active={tab === 'quality'} onClick={() => setTab('quality')} icon={<Shield size={13} />} />
        <Tab label="Verdict" active={tab === 'verdict'} onClick={() => setTab('verdict')} />
      </div>

      {/* ─── Review Tab ─── */}
      {tab === 'review' && (
        <div style={styles.tabContent}>
          {/* Comment composer (when a paragraph is selected) */}
          {activeSection !== null && (
            <div style={styles.composer}>
              <div style={styles.composerHeader}>
                <span style={styles.composerLabel}>Commenting on paragraph {activeSection + 1}</span>
                <button style={styles.composerClose} onClick={() => setActiveSection(null)}>×</button>
              </div>
              <div style={styles.typeRow}>
                {[
                  { key: 'comment', label: 'Comment', icon: <MessageSquare size={12} />, color: 'var(--purple)' },
                  { key: 'suggestion', label: 'Suggestion', icon: <Lightbulb size={12} />, color: 'var(--warning)' },
                  { key: 'issue', label: 'Issue', icon: <AlertTriangle size={12} />, color: 'var(--danger)' },
                ].map(t => (
                  <button
                    key={t.key}
                    style={{
                      ...styles.typeBtn,
                      ...(commentType === t.key ? { background: t.color + '18', color: t.color, borderColor: t.color + '40' } : {}),
                    }}
                    onClick={() => setCommentType(t.key)}
                  >
                    {t.icon}
                    {t.label}
                  </button>
                ))}
              </div>
              <textarea
                style={styles.textarea}
                placeholder="Write your review comment..."
                value={newComment}
                onChange={e => setNewComment(e.target.value)}
                rows={3}
                onKeyDown={e => { if (e.key === 'Enter' && e.metaKey) handleSubmitComment() }}
              />
              <div style={styles.composerFooter}>
                <span style={styles.hint}>⌘ + Enter to submit</span>
                <button style={styles.submitBtn} onClick={handleSubmitComment} disabled={!newComment.trim()}>
                  <Send size={14} />
                  Submit
                </button>
              </div>
            </div>
          )}

          {/* Comments list */}
          <div style={styles.commentsList}>
            {activeSection === null && comments.length === 0 && (
              <div style={styles.emptyState}>
                <MessageSquare size={32} style={{ color: 'var(--text-dim)' }} />
                <p style={styles.emptyTitle}>No comments yet</p>
                <p style={styles.emptyHint}>Click on a paragraph in the manuscript to start reviewing</p>
              </div>
            )}

            {comments.map(comment => (
              <CommentCard key={comment.id} comment={comment} addReply={addReply} setActiveSection={setActiveSection} />
            ))}
          </div>
        </div>
      )}

      {/* ─── Quality Tab ─── */}
      {tab === 'quality' && (
        <div style={styles.tabContent}>
          <QualityChecklist />
        </div>
      )}

      {/* ─── Verdict Tab ─── */}
      {tab === 'verdict' && (
        <div style={styles.tabContent}>
          <VerdictPanel verdict={verdict} setVerdict={setVerdict} commentCount={comments.length} />
        </div>
      )}
    </div>
  )
}

function Tab({ label, active, onClick, count, icon }) {
  return (
    <button
      style={{ ...styles.tab, ...(active ? styles.tabActive : {}) }}
      onClick={onClick}
    >
      {icon}
      {label}
      {count > 0 && <span style={styles.tabBadge}>{count}</span>}
    </button>
  )
}

function CommentCard({ comment, addReply, setActiveSection }) {
  const [showReply, setShowReply] = useState(false)
  const [replyText, setReplyText] = useState('')
  const [expanded, setExpanded] = useState(true)

  const typeColor =
    comment.type === 'issue' ? 'var(--danger)' :
    comment.type === 'suggestion' ? 'var(--warning)' :
    'var(--purple)'

  const typeIcon =
    comment.type === 'issue' ? <AlertTriangle size={12} /> :
    comment.type === 'suggestion' ? <Lightbulb size={12} /> :
    <MessageSquare size={12} />

  const handleReply = () => {
    if (!replyText.trim()) return
    addReply(comment.id, replyText.trim())
    setReplyText('')
    setShowReply(false)
  }

  return (
    <div style={styles.commentCard}>
      <div style={styles.commentHeader}>
        <div style={{ ...styles.commentTypeBadge, background: typeColor + '18', color: typeColor }}>
          {typeIcon}
          <span style={{ fontSize: 11, fontWeight: 600 }}>{comment.type}</span>
        </div>
        <span style={styles.commentPara} onClick={() => setActiveSection(comment.paragraphIdx)}>
          ¶{comment.paragraphIdx + 1}
        </span>
        <button style={styles.collapseBtn} onClick={() => setExpanded(!expanded)}>
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>

      {expanded && (
        <>
          <div style={styles.commentBody}>
            <span style={styles.commentAuthor}>{comment.author}</span>
            <p style={styles.commentText}>{comment.text}</p>
          </div>

          {/* Replies (author responses) */}
          {comment.replies.map(reply => (
            <div key={reply.id} style={styles.reply}>
              <div style={styles.replyBar} />
              <div>
                <span style={styles.replyAuthor}>{reply.author}</span>
                <p style={styles.replyText}>{reply.text}</p>
              </div>
            </div>
          ))}

          <div style={styles.commentActions}>
            <button style={styles.replyBtn} onClick={() => setShowReply(!showReply)}>
              Reply as Author
            </button>
          </div>

          {showReply && (
            <div style={styles.replyComposer}>
              <textarea
                style={{ ...styles.textarea, fontSize: 13 }}
                placeholder="Author response..."
                value={replyText}
                onChange={e => setReplyText(e.target.value)}
                rows={2}
              />
              <button style={styles.replySubmit} onClick={handleReply}>Send</button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

function VerdictPanel({ verdict, setVerdict, commentCount }) {
  const [summary, setSummary] = useState('')

  const options = [
    { key: 'accept', label: 'Accept', desc: 'Paper is ready for publication', icon: <CheckCircle2 size={18} />, color: 'var(--success)' },
    { key: 'minor', label: 'Minor Revisions', desc: 'Small changes needed before acceptance', icon: <AlertCircle size={18} />, color: 'var(--warning)' },
    { key: 'major', label: 'Major Revisions', desc: 'Significant changes required, re-review needed', icon: <AlertTriangle size={18} />, color: 'var(--warning)' },
    { key: 'reject', label: 'Reject', desc: 'Paper is not suitable for this journal', icon: <XCircle size={18} />, color: 'var(--danger)' },
  ]

  return (
    <div style={styles.verdictWrap}>
      <h3 style={styles.verdictTitle}>Final Recommendation</h3>
      <p style={styles.verdictSub}>Select your recommendation based on your review ({commentCount} comments)</p>

      <div style={styles.verdictOptions}>
        {options.map(opt => (
          <button
            key={opt.key}
            style={{
              ...styles.verdictOption,
              ...(verdict === opt.key ? { borderColor: opt.color, background: opt.color + '10' } : {}),
            }}
            onClick={() => setVerdict(opt.key)}
          >
            <span style={{ color: verdict === opt.key ? opt.color : 'var(--text-muted)' }}>{opt.icon}</span>
            <div style={{ flex: 1 }}>
              <span style={{ ...styles.verdictOptionLabel, color: verdict === opt.key ? opt.color : 'var(--text)' }}>
                {opt.label}
              </span>
              <span style={styles.verdictOptionDesc}>{opt.desc}</span>
            </div>
            {verdict === opt.key && (
              <div style={{ ...styles.verdictCheck, background: opt.color }}>
                <CheckCircle2 size={14} color="#fff" />
              </div>
            )}
          </button>
        ))}
      </div>

      <div style={styles.summarySection}>
        <label style={styles.summaryLabel}>Review Summary (for editor)</label>
        <textarea
          style={{ ...styles.textarea, minHeight: 120 }}
          placeholder="Summarize your key findings and recommendation rationale..."
          value={summary}
          onChange={e => setSummary(e.target.value)}
        />
      </div>

      <button
        style={{
          ...styles.submitVerdict,
          opacity: verdict && summary.trim() ? 1 : 0.4,
        }}
        disabled={!verdict || !summary.trim()}
      >
        Submit Review
      </button>
    </div>
  )
}

const styles = {
  panel: {
    width: 420,
    background: 'var(--bg-elevated)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    flexShrink: 0,
  },
  tabs: {
    display: 'flex',
    borderBottom: '1px solid var(--card-border)',
    padding: '0 8px',
    gap: 0,
    flexShrink: 0,
  },
  tab: {
    flex: 1,
    padding: '12px 8px',
    fontSize: 13,
    fontWeight: 500,
    color: 'var(--text-muted)',
    background: 'none',
    border: 'none',
    borderBottom: '2px solid transparent',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    transition: 'all 0.15s',
  },
  tabActive: {
    color: 'var(--purple)',
    borderBottomColor: 'var(--purple)',
  },
  tabBadge: {
    background: 'var(--purple)',
    color: '#fff',
    fontSize: 10,
    fontWeight: 700,
    padding: '1px 6px',
    borderRadius: 10,
  },
  tabContent: {
    flex: 1,
    overflow: 'auto',
    display: 'flex',
    flexDirection: 'column',
  },

  /* Composer */
  composer: {
    padding: 16,
    borderBottom: '1px solid var(--card-border)',
    background: 'var(--card)',
    flexShrink: 0,
  },
  composerHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  composerLabel: {
    fontSize: 12,
    fontWeight: 600,
    color: 'var(--purple)',
  },
  composerClose: {
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    fontSize: 18,
    cursor: 'pointer',
    padding: '0 4px',
  },
  typeRow: {
    display: 'flex',
    gap: 6,
    marginBottom: 10,
  },
  typeBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: 5,
    padding: '4px 10px',
    fontSize: 12,
    fontWeight: 500,
    color: 'var(--text-muted)',
    background: 'none',
    border: '1px solid var(--card-border)',
    borderRadius: 6,
    cursor: 'pointer',
    transition: 'all 0.15s',
  },
  textarea: {
    width: '100%',
    background: 'var(--bg)',
    border: '1px solid var(--card-border)',
    borderRadius: 8,
    padding: 12,
    color: 'var(--text)',
    fontSize: 14,
    fontFamily: 'inherit',
    resize: 'vertical',
    outline: 'none',
    lineHeight: 1.5,
  },
  composerFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  hint: {
    fontSize: 11,
    color: 'var(--text-dim)',
  },
  submitBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '8px 16px',
    background: 'var(--purple)',
    color: '#fff',
    fontSize: 13,
    fontWeight: 600,
    border: 'none',
    borderRadius: 8,
    cursor: 'pointer',
  },

  /* Comments list */
  commentsList: {
    flex: 1,
    overflow: 'auto',
    padding: 12,
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  emptyState: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: '60px 24px',
    textAlign: 'center',
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: 600,
    color: 'var(--text-muted)',
  },
  emptyHint: {
    fontSize: 13,
    color: 'var(--text-dim)',
    maxWidth: 220,
  },

  /* Comment card */
  commentCard: {
    background: 'var(--card)',
    borderRadius: 10,
    border: '1px solid var(--card-border)',
    overflow: 'hidden',
  },
  commentHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '10px 12px 0',
  },
  commentTypeBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    padding: '2px 8px',
    borderRadius: 4,
    fontSize: 11,
    fontWeight: 600,
    textTransform: 'capitalize',
  },
  commentPara: {
    fontSize: 11,
    fontWeight: 600,
    color: 'var(--text-dim)',
    cursor: 'pointer',
    marginLeft: 'auto',
  },
  collapseBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-dim)',
    cursor: 'pointer',
    padding: 2,
    display: 'flex',
  },
  commentBody: {
    padding: '8px 12px 12px',
  },
  commentAuthor: {
    fontSize: 12,
    fontWeight: 600,
    color: 'var(--text)',
    display: 'block',
    marginBottom: 4,
  },
  commentText: {
    fontSize: 13,
    lineHeight: 1.6,
    color: 'var(--text-secondary)',
  },
  commentActions: {
    padding: '0 12px 10px',
  },
  replyBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--purple)',
    fontSize: 12,
    fontWeight: 600,
    cursor: 'pointer',
    padding: 0,
  },

  /* Replies */
  reply: {
    display: 'flex',
    gap: 10,
    padding: '0 12px 10px',
    marginLeft: 12,
  },
  replyBar: {
    width: 2,
    background: 'var(--purple-border)',
    borderRadius: 1,
    flexShrink: 0,
  },
  replyAuthor: {
    fontSize: 12,
    fontWeight: 600,
    color: 'var(--cta)',
    display: 'block',
    marginBottom: 2,
  },
  replyText: {
    fontSize: 13,
    lineHeight: 1.5,
    color: 'var(--text-secondary)',
  },
  replyComposer: {
    padding: '0 12px 12px',
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  replySubmit: {
    alignSelf: 'flex-end',
    padding: '6px 14px',
    background: 'var(--cta)',
    color: '#fff',
    fontSize: 12,
    fontWeight: 600,
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
  },

  /* Verdict */
  verdictWrap: {
    padding: 20,
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  verdictTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: 'var(--text)',
  },
  verdictSub: {
    fontSize: 13,
    color: 'var(--text-muted)',
    marginTop: -8,
  },
  verdictOptions: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  verdictOption: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '14px 16px',
    background: 'var(--card)',
    border: '1px solid var(--card-border)',
    borderRadius: 10,
    cursor: 'pointer',
    transition: 'all 0.15s',
    textAlign: 'left',
  },
  verdictOptionLabel: {
    display: 'block',
    fontSize: 14,
    fontWeight: 600,
  },
  verdictOptionDesc: {
    display: 'block',
    fontSize: 12,
    color: 'var(--text-muted)',
    marginTop: 2,
  },
  verdictCheck: {
    width: 24,
    height: 24,
    borderRadius: 12,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  summarySection: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  summaryLabel: {
    fontSize: 13,
    fontWeight: 600,
    color: 'var(--text)',
  },
  submitVerdict: {
    padding: '14px',
    background: 'var(--cta)',
    color: '#fff',
    fontSize: 15,
    fontWeight: 700,
    border: 'none',
    borderRadius: 10,
    cursor: 'pointer',
    transition: 'opacity 0.15s',
  },
}
