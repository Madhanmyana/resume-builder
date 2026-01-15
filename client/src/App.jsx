import { Routes, Route } from 'react-router-dom'
import TemplateGallery from './pages/TemplateGallery'
import ResumeEditor from './pages/ResumeEditor'
import { SpeedInsights } from "@vercel/speed-insights/react"
// 1. Add this new import for Analytics
import { Analytics } from "@vercel/analytics/react"

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<TemplateGallery />} />
        <Route path="/editor/:templateId" element={<ResumeEditor />} />
      </Routes>

      <SpeedInsights />
      {/* 2. Add the Analytics component here */}
      <Analytics />
    </>
  )
}

export default App