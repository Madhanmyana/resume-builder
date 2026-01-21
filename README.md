# 🎓 BackBenchers Resume Builder

A modern, full-stack resume builder with 30+ professional templates and multiple export options.

![Resume Builder](https://img.shields.io/badge/React-18-blue) ![Node.js](https://img.shields.io/badge/Node.js-18+-green) ![License](https://img.shields.io/badge/License-MIT-yellow)

## ✨ Features

- **30+ Professional Templates** - Organized in 6 categories (Professional, Modern, Creative, Minimal, Executive, Technical)
- **🤖 Power AI Tools**:
  - **Skill Categorizer**: Instantly group skills by Type or Expertise.
  - **ATS Scorer**: Detailed analysis with "Missing Keywords" detection.
  - **Text Polisher**: Fix grammar and improve professional tone in one click.
- **📱 Fully Mobile Responsive** - Edit your resume on any device with a touch-friendly interface.
- **Live Preview** - See your changes instantly as you type
- **Multiple Export Options** - Download as PDF or DOCX with real text (ATS-friendly)
- **Dark Theme UI** - Beautiful, modern interface
- **Auto-Save** - Never lose your progress
- **Template Switching** - Change templates anytime without losing data

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   cd "m:\project\back benchers resume builder"
   ```

2. **Install Frontend Dependencies**
   ```bash
   cd client
   npm install
   ```

3. **Install Backend Dependencies**
   ```bash
   cd ../server
   npm install
   ```

### Running the Application

1. **Start the Frontend** (Terminal 1)
   ```bash
   cd client
   npm run dev
   ```
   Frontend will be available at: http://localhost:5173

2. **Start the Backend** (Terminal 2)
   ```bash
   cd server
   npm start
   ```
   Backend will be available at: http://localhost:5000

## 📁 Project Structure

```
back benchers resume builder/
├── client/                     # React Frontend (Vite)
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   │   ├── NavBar.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/             # Main pages
│   │   │   ├── TemplateGallery.jsx
│   │   │   └── ResumeEditor.jsx
│   │   ├── templates/         # Resume templates
│   │   │   ├── index.js       # Template registry
│   │   │   ├── renderer.jsx   # Template renderer
│   │   │   └── templates.css  # Template styles
│   │   ├── styles/            # Global styles
│   │   └── utils/             # Utilities (export, etc.)
│   └── package.json
│
├── server/                     # Node.js Backend (Express)

│   ├── server.js              # Express server
│   └── package.json
│
└── README.md
```

## 📋 Template Categories

| Category | Templates | Description |
|----------|-----------|-------------|
| **Professional** | Classic, Corporate, Executive Pro, Traditional, Formal | Traditional and corporate-friendly |
| **Modern** | Contemporary, Sleek, Bold, Dynamic, Fresh | Current design trends |
| **Creative** | Artistic, Designer, Colorful, Unique, Portfolio | For creative professionals |
| **Minimal** | Clean, Simple, Elegant, Zen, Whitespace | Less is more |
| **Executive** | Leadership, Senior, Director, Manager, Expert | Senior-level focused |
| **Technical** | Developer, Engineer, IT Pro, Data, DevOps | Tech-focused layouts |

## 🔧 API Endpoints

### Backend (Port 5000)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health Check |
| POST | `/api/ai/generate-summary` | Generate Resume Summary |
| POST | `/api/ai/fix-text` | Fix Grammar & Tone |
| POST | `/api/ai/ats-score` | Calculate ATS Score |
| POST | `/api/ai/tailor-resume` | Tailor Resume to Job Description |


## 📤 Export Options

### PDF Export
- Uses browser print functionality
- Proper A4 sizing (210mm × 297mm)
- Real text (ATS-friendly)
- Correct font rendering

### DOCX Export
- Uses `docx` library
- Real Word document format
- Proper formatting and sections
- Editable in MS Word

## 🛠️ Tech Stack

### Frontend
- React 18
- Vite
- React Router DOM
- Lucide React (Icons)
- Vanilla CSS

### Backend
- Node.js
- Express

- CORS

### Export Libraries
- `docx` - Word document generation
- `file-saver` - File downloads

## 🌍 Deployment

### Unified Deployment (Vercel)

The project is configured for **Serverless Single-Repo Deployment**. You can deploy both Frontend and Backend together on Vercel.

1.  **Push to GitHub**: Upload this repository to your GitHub account.
2.  **Import in Vercel**:
    - Go to Vercel Dashboard → New Project.
    - Import your repository.
    - Vercel will automatically detect `Vite` for the frontend.
3.  **Environment Variables**:
    - Add `GROQ_API_KEY` : (Your Groq API Key)
4.  **Deploy**: Click Deploy!
    - Frontend will be hosted at `https://your-app.vercel.app`
    - Backend API will be available at `https://your-app.vercel.app/api/...`

*(Configured via `vercel.json` and root `package.json`)*


## 👨‍💻 Authors

- **Narendra Yenagandula**
- **Madhan Myana**

## 📄 License

This project is open source and available under the MIT License.

---

Built with ❤️ by BackBenchers
