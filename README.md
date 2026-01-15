# 🎓 BackBenchers Resume Builder

A modern, full-stack resume builder with 30+ professional templates, LinkedIn import, and multiple export options.

![Resume Builder](https://img.shields.io/badge/React-18-blue) ![Node.js](https://img.shields.io/badge/Node.js-18+-green) ![License](https://img.shields.io/badge/License-MIT-yellow)

## ✨ Features

- **30+ Professional Templates** - Organized in 6 categories (Professional, Modern, Creative, Minimal, Executive, Technical)
- **Live Preview** - See your changes instantly as you type
- **LinkedIn Import (Beta)** - Auto-fill from your LinkedIn profile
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
│   ├── services/
│   │   └── linkedinScraper.js # LinkedIn scraping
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
| GET | `/api/health` | Health check |
| POST | `/api/scrape` | Scrape LinkedIn profile |

**Scrape Request Body:**
```json
{
  "url": "https://www.linkedin.com/in/username"
}
```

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
- Puppeteer (LinkedIn scraping)
- CORS

### Export Libraries
- `docx` - Word document generation
- `file-saver` - File downloads

## 👨‍💻 Authors

- **Narendra Yenagandula**
- **Madhan Myana**

## 📄 License

This project is open source and available under the MIT License.

---

Built with ❤️ by BackBenchers
