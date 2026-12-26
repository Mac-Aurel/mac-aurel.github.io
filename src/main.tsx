import { createRoot } from 'react-dom/client'
import '@fontsource/mansalva/latin-400.css'
import '@fontsource/mansalva/latin-ext-400.css'
import '@fontsource/cormorant-upright/latin-500.css'
import '@fontsource/cormorant-upright/latin-600.css'
import '@fontsource/chiron-goround-tc/latin-400.css'
import '@fontsource/chiron-goround-tc/latin-500.css'
import '@fontsource/chiron-goround-tc/latin-700.css'
import './styles.css'
import App from './App'

createRoot(document.getElementById('root')!).render(<App />)
