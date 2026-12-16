import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Theme } from '@astryxdesign/core/theme'
import '@fontsource/gloock/400.css'
import '@fontsource-variable/hanken-grotesk/index.css'
import './index.css'
import './site.css'
import { vtcTheme } from './theme/vtcTheme'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Theme theme={vtcTheme} mode="light">
      <App />
    </Theme>
  </StrictMode>,
)
