/* ============================================
   EmptyState.tsx
   Show before first search or when no results
   Props to add (optional):
   - message?: string — custom message
   ============================================ */

import './EmptyState.css'

function EmptyState() {
  return (
    <div className="empty-state">
      <span className="empty-icon">🍽️</span>
      <p className="empty-title">Search for a recipe</p>
      <p className="empty-sub">Try "chicken", "pasta", "soup" or any ingredient</p>
    </div>
  )
}

export default EmptyState