import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Expose Supabase env vars (provided by the Vercel/Supabase integration) to the client
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
})
