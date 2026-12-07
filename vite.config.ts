import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Security headers for local dev/preview parity. Production hosting applies
// the full set (incl. CSP) from public/_headers or vercel.json — see SECURITY.md.
// CSP is intentionally not set here: Vite dev/HMR requires inline/eval scripts.
const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
  ],
  build: {
    // Never ship source maps (or the original source comments) to production.
    sourcemap: false,
  },
  server: {
    headers: securityHeaders,
  },
  preview: {
    headers: securityHeaders,
  },
})
