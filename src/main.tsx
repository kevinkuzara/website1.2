import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Theme } from '@astryxdesign/core/theme'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource/sofia-sans/400.css'
import '@fontsource/sofia-sans/600.css'
import '@fontsource/sofia-sans/700.css'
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
