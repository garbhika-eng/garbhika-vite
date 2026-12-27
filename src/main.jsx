import {LocaleProvider} from './i18n/Locale.jsx'
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { MotionConfig } from 'framer-motion'
import { store } from './app/store.js'
import App from './App.jsx'
import ErrorBoundary from './components/common/ErrorBoundary.jsx'
import { startBalancing } from './components/common/balanceGrids.js'
import './index.css'
import './ui/reference-design.css'
import './ui/public-usability.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <LocaleProvider><BrowserRouter>
        {/* reducedMotion="user" respects the OS-level prefers-reduced-motion
            setting automatically, disabling scroll/hover animations for
            anyone who has asked for that instead of leaving content stuck
            at opacity 0 for them. */}
        <MotionConfig reducedMotion="user">
          <ErrorBoundary><App /></ErrorBoundary>
        </MotionConfig>
      </BrowserRouter></LocaleProvider>
    </Provider>
  </React.StrictMode>
)

startBalancing()
