import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'reveal.js/reveal.css'
import './theme.css'
import './code-theme.css'
import { Presentation } from './presentation'

const root = document.getElementById('root')
if (!root) throw new Error('Missing #root element')

createRoot(root).render(
  <StrictMode>
    <Presentation />
  </StrictMode>,
)
