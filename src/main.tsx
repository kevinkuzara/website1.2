import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Theme } from '@astryxdesign/core/theme'
import '@fontsource/host-grotesk/400.css'
import '@fontsource/host-grotesk/500.css'
import '@fontsource/host-grotesk/600.css'
import '@fontsource/atkinson-hyperlegible-mono/400.css'
import './index.css'
import './site.css'
import { vtcTheme } from './theme/vtcTheme'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Theme theme={vtcTheme} mode="dark">
      <App />
    </Theme>
  </StrictMode>,
)
