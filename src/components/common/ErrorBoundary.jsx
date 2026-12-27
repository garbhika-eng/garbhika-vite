import React from 'react'
import { L } from '../../i18n/Locale.jsx'

// Shows a plain message instead of a blank page when a screen fails to draw, for example when a new
// release has replaced the files that an already open tab still asks for.
export default class ErrorBoundary extends React.Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidUpdate(previous) {
    if (this.state.failed && previous.resetKey !== this.props.resetKey) this.setState({ failed: false })
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div role="alert" style={{ minHeight: '60vh', display: 'grid', placeContent: 'center', justifyItems: 'center', gap: 14, padding: 24, textAlign: 'center' }}>
        <L as="h1" style={{ fontSize: 26, color: '#330d3b', margin: 0 }}>This page could not be shown</L>
        <L as="p" style={{ margin: 0, color: '#554758' }}>Please reload. If it keeps happening, tell us through the Contact page.</L>
        <L as="button" type="button" onClick={() => window.location.reload()} style={{ minHeight: 44, padding: '10px 22px', border: 0, borderRadius: 999, background: '#63376c', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>Reload page</L>
        <L as="a" href="/" style={{ color: '#63376c', textDecoration: 'underline' }}>Go to the home page</L>
      </div>
    )
  }
}
