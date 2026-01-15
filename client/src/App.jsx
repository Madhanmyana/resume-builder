import { Routes, Route } from 'react-router-dom'
import TemplateGallery from './pages/TemplateGallery'
import ResumeEditor from './pages/ResumeEditor'

function App() {
  return (
    <Routes>
      <Route path="/" element={<TemplateGallery />} />
      <Route path="/editor/:templateId" element={<ResumeEditor />} />
    </Routes>
  )
}

export default App
