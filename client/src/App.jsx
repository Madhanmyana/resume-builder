import { Routes, Route } from 'react-router-dom'
import TemplateGallery from './pages/TemplateGallery'
import ResumeEditor from './pages/ResumeEditor'
// 1. Import the SpeedInsights component
import { SpeedInsights } from "@vercel/speed-insights/react"

function App() {
  return (
    // 2. Wrap everything in a React Fragment
    <>
      <Routes>
        <Route path="/" element={<TemplateGallery />} />
        <Route path="/editor/:templateId" element={<ResumeEditor />} />
      </Routes>

      {/* 3. Add the SpeedInsights component here */}
      <SpeedInsights />
    </>
  )
}

export default App