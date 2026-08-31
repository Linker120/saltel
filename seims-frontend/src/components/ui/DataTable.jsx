import EmptyState from './EmptyState'

function SkeletonRow({ cols }) {
  return (
    <tr>
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} style={{ padding: '13px 16px', borderBottom: '1px solid #F1F5F9' }}>
          <span className="skeleton" style={{ display: 'block', height: 13, borderRadius: 4, width: `${55 + (i * 19) % 38}%` }} />
        </td>
      ))}
    </tr>
  )
}

export default function DataTable({ columns, data, loading, emptyTitle, emptyDescription, emptyAction }) {
  if (loading) {
    return (
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
              {columns.map(col => (
                <th key={col.key} style={{
                  textAlign: 'left', padding: '10px 16px',
                  fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase',
                  letterSpacing: '0.08em', color: '#94A3B8', whiteSpace: 'nowrap',
                  userSelect: 'none',
                }}>
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 5 }).map((_, i) => (
              <SkeletonRow key={i} cols={columns.length} />
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  if (!data || data.length === 0) {
    return (
      <EmptyState
        title={emptyTitle || 'No records found'}
        description={emptyDescription}
        action={emptyAction}
      />
    )
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
            {columns.map(col => (
              <th key={col.key} style={{
                textAlign: 'left', padding: '10px 16px',
                fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase',
                letterSpacing: '0.08em', color: '#94A3B8', whiteSpace: 'nowrap',
                userSelect: 'none',
              }}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr
              key={row.id ?? i}
              style={{ borderBottom: '1px solid #F1F5F9', transition: 'background 0.1s' }}
              onMouseEnter={e => e.currentTarget.style.background = '#F8FAFC'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              {columns.map(col => (
                <td key={col.key} style={{
                  padding: '12px 16px', fontSize: 13,
                  color: '#374151', verticalAlign: 'middle',
                }}>
                  {col.render ? col.render(row) : (row[col.key] ?? <span style={{ color: '#CBD5E1' }}>—</span>)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Footer */}
      <div style={{
        padding: '9px 16px',
        borderTop: '1px solid #F1F5F9',
        background: '#FAFBFC',
        display: 'flex', alignItems: 'center',
      }}>
        <span style={{ fontSize: 11, color: '#94A3B8' }}>
          {data.length} {data.length === 1 ? 'record' : 'records'}
        </span>
      </div>
    </div>
  )
}
