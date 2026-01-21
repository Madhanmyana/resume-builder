import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    User,
    BookOpen,
    Code,
    Briefcase,
    Award,
    Link as LinkIcon,
    Layers,
    Building2,
    Plus,
    Trash2,
    FileText,
    Download,
    ArrowLeft,
    Check,
    ChevronDown,
    Sparkles,
    X,
    Wand2,
    Target,
    FileCheck,
    MessageSquare,
    Lightbulb,
    AlertCircle,
    Copy,
    BarChart3,
    GraduationCap
} from 'lucide-react';
import NavBar from '../components/NavBar';
import { TEMPLATES, getTemplateById, TEMPLATE_CATEGORIES } from '../templates';
import { renderTemplate } from '../templates/renderer';
import { generatePDF, generateDOCX } from '../utils/export';
import {
    generateSummary,
    generateBullets,
    categorizeSkills,
    quantifyText,
    analyzeProject,
    suggestSkills,
    getATSScore,
    fixText,
    generateCoverLetter,
    generateInterviewQuestions,
    checkAIHealth
} from '../utils/ai';
import './ResumeEditor.css';

const TABS = [
    { id: 'personal', icon: User, label: 'Personal' },
    { id: 'links', icon: LinkIcon, label: 'Links' },
    { id: 'education', icon: BookOpen, label: 'Education' },
    { id: 'skills', icon: Code, label: 'Skills' },
    { id: 'experience', icon: Building2, label: 'Experience' },
    { id: 'projects', icon: Briefcase, label: 'Projects' },
    { id: 'certifications', icon: Award, label: 'Certs' },
    { id: 'extras', icon: Layers, label: 'Extras' },
];

// Sample data for debugging/demo purposes
const SAMPLE_DATA = {
    fullName: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+91 98765 43210',
    location: 'Hyderabad, India',
    summary: 'Passionate Full Stack Developer with 3+ years of experience in building scalable web applications. Proficient in React, Node.js, and cloud technologies. Strong problem-solving skills with a focus on delivering high-quality, user-centric solutions.',
    skills: 'JavaScript, TypeScript, React, Node.js, Express, MongoDB, PostgreSQL, AWS, Docker, Git, REST APIs, GraphQL, Tailwind CSS, Next.js',
    education: [
        {
            id: 1,
            school: 'Indian Institute of Technology (IIT)',
            degree: 'B.Tech in Computer Science',
            year: '2018 - 2022',
            grade: '8.5 CGPA'
        },
        {
            id: 2,
            school: 'Delhi Public School',
            degree: 'Class XII - CBSE',
            year: '2016 - 2018',
            grade: '95%'
        }
    ],
    experience: [
        {
            id: 1,
            company: 'Tech Solutions Pvt. Ltd.',
            role: 'Senior Software Engineer',
            duration: 'Jan 2023 - Present',
            description: 'Led development of microservices architecture serving 1M+ users. Implemented CI/CD pipelines reducing deployment time by 60%. Mentored junior developers and conducted code reviews.'
        },
        {
            id: 2,
            company: 'StartupXYZ',
            role: 'Full Stack Developer',
            duration: 'Jul 2022 - Dec 2022',
            description: 'Built responsive web applications using React and Node.js. Integrated third-party APIs and payment gateways. Improved application performance by 40%.'
        }
    ],
    projects: [
        {
            id: 1,
            title: 'E-Commerce Platform',
            tech: 'React, Node.js, MongoDB, Stripe',
            link: 'https://github.com/johndoe/ecommerce',
            description: 'Full-featured online store with cart, checkout, and payment integration. Handles 10K+ daily transactions.'
        },
        {
            id: 2,
            title: 'Task Management App',
            tech: 'Next.js, PostgreSQL, Prisma',
            link: 'https://github.com/johndoe/taskmanager',
            description: 'Collaborative project management tool with real-time updates, drag-and-drop, and team features.'
        }
    ],
    certificates: [
        { id: 1, name: 'AWS Certified Developer', issuer: 'Amazon Web Services' },
        { id: 2, name: 'React Professional Certificate', issuer: 'Meta' }
    ],
    socialLinks: [
        { id: 1, label: 'GitHub', link: 'https://github.com/johndoe', showIcon: true },
        { id: 2, label: 'LinkedIn', link: 'https://linkedin.com/in/johndoe', showIcon: true },
        { id: 3, label: 'Portfolio', link: 'https://johndoe.dev', showIcon: true }
    ],
    codingProfiles: [
        { id: 1, platform: 'LeetCode', link: 'https://leetcode.com/johndoe' },
        { id: 2, platform: 'HackerRank', link: 'https://hackerrank.com/johndoe' }
    ],
    customSections: [
        { id: 1, title: 'Languages', description: 'English (Fluent), Hindi (Native), Telugu (Native)' },
        { id: 2, title: 'Interests', description: 'Open Source Contributing, Technical Blogging, Competitive Programming' }
    ],
};

// Text validation utility - detects formatting issues
const detectTextIssue = (text, fieldType) => {
    if (!text || !text.trim()) return null;

    // Check for capitalization issues in name fields
    if (fieldType === 'name') {
        // Split by any word boundary (spaces, commas, etc) but keep separators
        const hasCapIssue = /\b[a-z]/.test(text); // Any word starting with lowercase
        if (hasCapIssue) {
            return {
                type: 'capitalization',
                message: 'Capitalize first letter',
                fix: () => text.replace(/\b([a-z])/g, (match) => match.toUpperCase())
            };
        }
    }

    // Check for email format
    if (fieldType === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (text.length > 3 && !emailRegex.test(text)) {
            return { type: 'format', message: 'Invalid email format', fix: null };
        }
    }

    // Check for multiple spaces
    if (/\s{2,}/.test(text)) {
        return {
            type: 'spacing',
            message: 'Extra spaces detected',
            fix: () => text.replace(/\s{2,}/g, ' ').trim()
        };
    }

    return null;
};

const initialResumeData = {
    fullName: '',
    email: '',
    phone: '',
    location: '',
    summary: '',
    skills: '',
    education: [],
    experience: [],
    projects: [],
    certificates: [],
    socialLinks: [],
    codingProfiles: [],
    customSections: [],
};

export default function ResumeEditor() {
    const { templateId } = useParams();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('personal');
    const [resumeData, setResumeData] = useState(initialResumeData);
    const [linkedinUrl, setLinkedinUrl] = useState('');
    const [isImporting, setIsImporting] = useState(false);
    const [templateSelectorOpen, setTemplateSelectorOpen] = useState(false);
    const [currentTemplate, setCurrentTemplate] = useState(templateId);

    // AI State
    const [aiModal, setAiModal] = useState(null); // 'summary', 'ats', 'cover', 'interview', 'skills'
    const [aiLoading, setAiLoading] = useState(false);
    const [aiError, setAiError] = useState(null);
    const [aiResult, setAiResult] = useState(null);
    const [selectedSummary, setSelectedSummary] = useState(null);
    const [aiAvailable, setAiAvailable] = useState(false);
    const [summaryKeywords, setSummaryKeywords] = useState('');
    const [jobTitle, setJobTitle] = useState('');

    const template = getTemplateById(currentTemplate);

    useEffect(() => {
        // Load saved data from localStorage
        const saved = localStorage.getItem('resumeData');
        if (saved) {
            try {
                setResumeData(JSON.parse(saved));
            } catch (e) {
                console.error('Failed to load saved data');
            }
        }
    }, []);

    useEffect(() => {
        // Auto-save to localStorage
        localStorage.setItem('resumeData', JSON.stringify(resumeData));
    }, [resumeData]);

    const handleInputChange = (field, value) => {
        setResumeData(prev => ({ ...prev, [field]: value }));
    };

    const handleArrayChange = (section, index, field, value) => {
        const updated = [...resumeData[section]];
        updated[index][field] = value;
        setResumeData(prev => ({ ...prev, [section]: updated }));
    };

    const addItem = (section, template) => {
        setResumeData(prev => ({
            ...prev,
            [section]: [...prev[section], { id: Date.now(), ...template }]
        }));
    };

    const removeItem = (section, index) => {
        const updated = [...resumeData[section]];
        updated.splice(index, 1);
        setResumeData(prev => ({ ...prev, [section]: updated }));
    };

    const handleExportPDF = async () => {
        await generatePDF(resumeData, currentTemplate);
    };

    const handleExportDOCX = async () => {
        await generateDOCX(resumeData);
    };

    // Check AI availability on mount
    useEffect(() => {
        checkAIHealth().then(setAiAvailable);
    }, []);

    // AI Handlers
    const openAiModal = (type) => {
        setAiModal(type);
        setAiResult(null);
        setAiError(null);
        setSelectedSummary(null);
    };

    const closeAiModal = () => {
        setAiModal(null);
        setAiResult(null);
        setAiError(null);
        setAiLoading(false);
    };

    const handleGenerateSummary = async () => {
        if (!summaryKeywords.trim()) {
            setAiError('Please enter some keywords or skills');
            return;
        }
        setAiLoading(true);
        setAiError(null);
        try {
            const summaries = await generateSummary(summaryKeywords, jobTitle);
            setAiResult(summaries);
        } catch (err) {
            setAiError('Failed to generate summaries. Is the AI server running?');
        }
        setAiLoading(false);
    };

    const applySummary = () => {
        if (selectedSummary !== null && aiResult) {
            handleInputChange('summary', aiResult[selectedSummary].text);
            closeAiModal();
        }
    };

    const handleGetATSScore = async () => {
        setAiLoading(true);
        setAiError(null);
        try {
            const result = await getATSScore(resumeData);
            setAiResult(result);
        } catch (err) {
            setAiError('Failed to analyze resume. Is the AI server running?');
        }
        setAiLoading(false);
    };

    const handleGenerateCoverLetter = async () => {
        setAiLoading(true);
        setAiError(null);
        try {
            const letter = await generateCoverLetter(resumeData, '', '');
            setAiResult(letter);
        } catch (err) {
            setAiError('Failed to generate cover letter. Is the AI server running?');
        }
        setAiLoading(false);
    };

    const handleGenerateInterviewQuestions = async () => {
        setAiLoading(true);
        setAiError(null);
        try {
            const questions = await generateInterviewQuestions(resumeData);
            setAiResult(questions);
        } catch (err) {
            setAiError('Failed to generate questions. Is the AI server running?');
        }
        setAiLoading(false);
    };

    const handleSuggestSkills = async () => {
        setAiLoading(true);
        setAiError(null);
        try {
            const skills = await suggestSkills(
                resumeData.experience?.[0]?.role || 'Software Developer',
                resumeData.skills,
                'tech'
            );
            setAiResult(skills);
        } catch (err) {
            setAiError('Failed to suggest skills. Is the AI server running?');
        }
        setAiLoading(false);
    };

    const addSkillToResume = (skill) => {
        const currentSkills = resumeData.skills ? resumeData.skills.split(',').map(s => s.trim()) : [];
        if (!currentSkills.includes(skill)) {
            const newSkills = [...currentSkills, skill].filter(Boolean).join(', ');
            handleInputChange('skills', newSkills);
        }
    };

    const handleImproveText = async (text, context, callback) => {
        try {
            const improved = await fixText(text, context);
            callback(improved);
        } catch (err) {
            console.error('Failed to improve text:', err);
        }
    };

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
    };

    // AI Bullet Generation
    const [bulletExpIndex, setBulletExpIndex] = useState(null);
    const [bulletJobTitle, setBulletJobTitle] = useState('');
    const [bulletCompany, setBulletCompany] = useState('');

    const openBulletModal = (index) => {
        const exp = resumeData.experience[index];
        setBulletExpIndex(index);
        setBulletJobTitle(exp?.role || '');
        setBulletCompany(exp?.company || '');
        openAiModal('bullets');
    };

    const handleGenerateBullets = async () => {
        setAiLoading(true);
        setAiError(null);
        try {
            const result = await generateBullets(bulletJobTitle, bulletCompany, '');
            setAiResult(result);
        } catch (err) {
            setAiError('Failed to generate bullets. Is the AI server running?');
        }
        setAiLoading(false);
    };

    const applyBullets = () => {
        if (bulletExpIndex !== null && aiResult) {
            const bulletText = aiResult.map(b => `• ${b}`).join('\n');
            handleArrayChange('experience', bulletExpIndex, 'description', bulletText);
            closeAiModal();
        }
    };

    // AI Project Analysis
    const [projectIndex, setProjectIndex] = useState(null);
    const [projectUrl, setProjectUrl] = useState('');

    const openProjectModal = (index) => {
        const proj = resumeData.projects[index];
        setProjectIndex(index);
        setProjectUrl(proj?.link || '');
        openAiModal('project');
    };

    const handleAnalyzeProject = async () => {
        setAiLoading(true);
        setAiError(null);
        try {
            const result = await analyzeProject(projectUrl, resumeData.projects[projectIndex]?.title || '', '');
            setAiResult(result);
        } catch (err) {
            setAiError('Failed to analyze project. Is the AI server running?');
        }
        setAiLoading(false);
    };

    const applyProjectAnalysis = () => {
        if (projectIndex !== null && aiResult) {
            handleArrayChange('projects', projectIndex, 'title', aiResult.title);
            handleArrayChange('projects', projectIndex, 'tech', aiResult.techStack);
            handleArrayChange('projects', projectIndex, 'description', aiResult.description);
            closeAiModal();
        }
    };

    // Job Description State (for Tailor, Extract, Compare)
    const [jobDescription, setJobDescription] = useState('');

    // Quantify Achievement
    const [quantifyInputText, setQuantifyInputText] = useState('');
    const [quantifyContext, setQuantifyContext] = useState('');

    const handleQuantify = async () => {
        if (!quantifyInputText.trim()) {
            setAiError('Please enter text to quantify');
            return;
        }
        setAiLoading(true);
        setAiError(null);
        try {
            const { quantifyText: quantifyAI } = await import('../utils/ai');
            const result = await quantifyAI(quantifyInputText, quantifyContext);
            setAiResult(result);
        } catch (err) {
            setAiError('Failed to quantify. Is the AI server running?');
        }
        setAiLoading(false);
    };

    // Tailor Resume
    const handleTailorResume = async () => {
        if (!jobDescription.trim()) {
            setAiError('Please enter a job description');
            return;
        }
        setAiLoading(true);
        setAiError(null);
        try {
            const { tailorResume } = await import('../utils/ai');
            const result = await tailorResume(resumeData, jobDescription);
            setAiResult(result);
        } catch (err) {
            setAiError('Failed to analyze. Is the AI server running?');
        }
        setAiLoading(false);
    };

    // Extract Keywords
    const handleExtractKeywords = async () => {
        if (!jobDescription.trim()) {
            setAiError('Please enter a job description');
            return;
        }
        setAiLoading(true);
        setAiError(null);
        try {
            const { extractKeywords } = await import('../utils/ai');
            const result = await extractKeywords(jobDescription);
            setAiResult(result);
        } catch (err) {
            setAiError('Failed to extract keywords. Is the AI server running?');
        }
        setAiLoading(false);
    };

    // Fix Text
    const [textToFix, setTextToFix] = useState('');
    const [fixContext, setFixContext] = useState('resume');
    const [fixUpdateCallback, setFixUpdateCallback] = useState(null);

    const handleFixText = async () => {
        if (!textToFix.trim()) {
            setAiError('Please enter text to improve');
            return;
        }
        setAiLoading(true);
        setAiError(null);
        try {
            const result = await fixText(textToFix, fixContext);
            setAiResult(result);
        } catch (err) {
            setAiError('Failed to fix text. Is the AI server running?');
        }
        setAiLoading(false);
    };

    const openFixTextModal = (text, callback) => {
        setTextToFix(text || '');
        setFixContext('resume');
        setFixUpdateCallback(() => callback);
        openAiModal('fixtext');
    };

    const handleApplyFixText = () => {
        if (fixUpdateCallback && aiResult) {
            fixUpdateCallback(aiResult);
            closeAiModal();
        }
    };

    // Compare Resume
    const handleCompareResume = async () => {
        if (!jobDescription.trim()) {
            setAiError('Please enter a job description');
            return;
        }
        setAiLoading(true);
        setAiError(null);
        try {
            const { compareResumeToJob } = await import('../utils/ai');
            const result = await compareResumeToJob(resumeData, jobDescription);
            setAiResult(result);
        } catch (err) {
            setAiError('Failed to compare. Is the AI server running?');
        }
        setAiLoading(false);
    };

    return (
        <div className="editor-page">
            <div className="editor-layout overleaf-layout">
                {/* 1. Sidebar */}
                <div className="layout-sidebar">
                    <div className="sidebar-brand">
                        <img src="/logo.png" alt="Logo" className="brand-logo-img" />
                        <span className="brand-resume">Resume Builder</span>
                    </div>
                    <div className="sidebar-nav">
                        {TABS.map((tab) => (
                            <button
                                key={tab.id}
                                className={`sidebar-tab ${activeTab === tab.id ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab.id)}
                            >
                                <tab.icon size={18} />
                                <span>{tab.label}</span>
                            </button>
                        ))}
                    </div>

                </div>

                {/* 2. Main Editor */}
                <div className="layout-editor">

                    {/* Form Content */}
                    <div className="editor-content">
                        {activeTab === 'personal' && (
                            <PersonalTab
                                data={resumeData}
                                onChange={handleInputChange}
                                onOpenSummaryAI={() => openAiModal('summary')}
                                onOpenFixText={(text) => openFixTextModal(text, (val) => handleInputChange('summary', val))}
                            />
                        )}
                        {activeTab === 'links' && (
                            <div className="form-section">
                                <h2 className="section-title">Social Links</h2>
                                <p className="section-hint">Add links to your LinkedIn, GitHub, Portfolio, etc.</p>
                                {resumeData.socialLinks.map((link, idx) => (
                                    <div key={link.id} className="array-item">
                                        <button className="remove-btn" onClick={() => removeItem('socialLinks', idx)}>
                                            <Trash2 size={14} />
                                        </button>
                                        <div className="array-item-grid">
                                            <input
                                                className="input-field"
                                                placeholder="Label (e.g., GitHub)"
                                                value={link.label}
                                                onChange={(e) => handleArrayChange('socialLinks', idx, 'label', e.target.value)}
                                            />
                                            <input
                                                className="input-field link-input"
                                                placeholder="URL"
                                                value={link.link}
                                                onChange={(e) => handleArrayChange('socialLinks', idx, 'link', e.target.value)}
                                            />
                                        </div>
                                        <label className="checkbox-label">
                                            <input
                                                type="checkbox"
                                                checked={link.showIcon !== false}
                                                onChange={(e) => handleArrayChange('socialLinks', idx, 'showIcon', e.target.checked)}
                                            />
                                            Show icon
                                        </label>
                                    </div>
                                ))}
                                <button className="add-btn" onClick={() => addItem('socialLinks', { label: '', link: '', showIcon: true })}>
                                    <Plus size={16} /> Add Link
                                </button>
                                <div className="quick-add">
                                    <span>Quick add:</span>
                                    {['GitHub', 'LinkedIn', 'Portfolio'].map(label => (
                                        <button
                                            key={label}
                                            className="quick-add-btn"
                                            onClick={() => addItem('socialLinks', { label, link: '', showIcon: true })}
                                        >
                                            + {label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                        {activeTab === 'education' && (
                            <div className="form-section">
                                <h2 className="section-title">Education</h2>
                                <p className="section-hint">Add your educational qualifications - degrees, schools, and achievements.</p>
                                {resumeData.education.map((edu, idx) => (
                                    <div key={edu.id} className="array-item">
                                        <button className="remove-btn" onClick={() => removeItem('education', idx)}>
                                            <Trash2 size={14} />
                                        </button>
                                        <div className="array-item-fields">
                                            <div className="field-half">
                                                <label className="input-label">Institute</label>
                                                <input
                                                    className="input-field"
                                                    placeholder="University Name"
                                                    value={edu.school || ''}
                                                    onChange={(e) => handleArrayChange('education', idx, 'school', e.target.value)}
                                                />
                                            </div>
                                            <div className="field-half">
                                                <label className="input-label">Degree</label>
                                                <input
                                                    className="input-field"
                                                    placeholder="B.Tech in Computer Science"
                                                    value={edu.degree || ''}
                                                    onChange={(e) => handleArrayChange('education', idx, 'degree', e.target.value)}
                                                />
                                            </div>
                                            <div className="field-half">
                                                <label className="input-label">Year</label>
                                                <input
                                                    className="input-field"
                                                    placeholder="2020 - 2024"
                                                    value={edu.year || ''}
                                                    onChange={(e) => handleArrayChange('education', idx, 'year', e.target.value)}
                                                />
                                            </div>
                                            <div className="field-half">
                                                <label className="input-label">Grade/GPA</label>
                                                <input
                                                    className="input-field"
                                                    placeholder="8.5 CGPA"
                                                    value={edu.grade || ''}
                                                    onChange={(e) => handleArrayChange('education', idx, 'grade', e.target.value)}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                <button className="add-btn" onClick={() => addItem('education', { school: '', degree: '', year: '', grade: '' })}>
                                    <Plus size={16} /> Add Education
                                </button>
                                <div className="quick-add">
                                    <span>Quick add:</span>
                                    {[
                                        { label: 'College', template: { school: '', degree: 'B.Tech', year: '', grade: '' } },
                                        { label: 'Class XII', template: { school: '', degree: 'Class XII - CBSE', year: '', grade: '' } },
                                        { label: 'Class X', template: { school: '', degree: 'Class X - CBSE', year: '', grade: '' } }
                                    ].map(item => (
                                        <button
                                            key={item.label}
                                            className="quick-add-btn"
                                            onClick={() => addItem('education', item.template)}
                                        >
                                            + {item.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                        {activeTab === 'skills' && (
                            <div className="form-section">
                                <h2 className="section-title">Technical Skills</h2>
                                <p className="section-hint">Separate skills with commas for better formatting</p>
                                <div className="skills-textarea-wrapper">
                                    <textarea
                                        className="input-textarea"
                                        placeholder="JavaScript, React, Node.js, Python, AWS, Docker..."
                                        value={resumeData.skills}
                                        onChange={(e) => handleInputChange('skills', e.target.value)}
                                    />
                                    {resumeData.skills && resumeData.skills.trim().length > 10 && (
                                        <button
                                            className="ai-categorize-btn"
                                            onClick={async () => {
                                                setAiLoading(true);
                                                setAiError(null);
                                                try {
                                                    const categories = await categorizeSkills(resumeData.skills);
                                                    setAiResult(categories);
                                                    openAiModal('categorize');
                                                } catch (err) {
                                                    setAiError('Failed to categorize skills');
                                                }
                                                setAiLoading(false);
                                            }}
                                            title="AI Categorize Skills"
                                            disabled={aiLoading}
                                        >
                                            {aiLoading ? '...' : <><Wand2 size={12} /> Categorize</>}
                                        </button>
                                    )}
                                </div>
                            </div>
                        )}
                        {activeTab === 'experience' && (
                            <div className="form-section">
                                <h2 className="section-title">Work Experience</h2>
                                {resumeData.experience.map((exp, idx) => (
                                    <div key={exp.id} className="array-item">
                                        <button className="remove-btn" onClick={() => removeItem('experience', idx)}>
                                            <Trash2 size={14} />
                                        </button>
                                        <div className="array-item-fields">
                                            <div className="field-half">
                                                <label className="input-label">Company</label>
                                                <input
                                                    className="input-field"
                                                    placeholder="Company Name"
                                                    value={exp.company || ''}
                                                    onChange={(e) => handleArrayChange('experience', idx, 'company', e.target.value)}
                                                />
                                            </div>
                                            <div className="field-half">
                                                <label className="input-label">Role</label>
                                                <input
                                                    className="input-field"
                                                    placeholder="Software Engineer"
                                                    value={exp.role || ''}
                                                    onChange={(e) => handleArrayChange('experience', idx, 'role', e.target.value)}
                                                />
                                            </div>
                                            <div className="field-half">
                                                <label className="input-label">Duration</label>
                                                <input
                                                    className="input-field"
                                                    placeholder="Jan 2023 - Present"
                                                    value={exp.duration || ''}
                                                    onChange={(e) => handleArrayChange('experience', idx, 'duration', e.target.value)}
                                                />
                                            </div>
                                            <div className="field-full">
                                                <div className="ai-section-header">
                                                    <label className="input-label">Description</label>
                                                    <div style={{ display: 'flex', gap: '8px' }}>
                                                        <button
                                                            className="ai-btn ai-btn-small"
                                                            onClick={() => openFixTextModal(exp.description, (val) => handleArrayChange('experience', idx, 'description', val))}
                                                        >
                                                            <Wand2 size={12} /> Fix Text
                                                        </button>
                                                        <button
                                                            className="ai-btn ai-btn-small"
                                                            onClick={() => openBulletModal(idx)}
                                                        >
                                                            <Wand2 size={12} /> Generate Bullets
                                                        </button>
                                                    </div>
                                                </div>
                                                <textarea
                                                    className="input-textarea"
                                                    placeholder="Key responsibilities and achievements..."
                                                    value={exp.description || ''}
                                                    onChange={(e) => handleArrayChange('experience', idx, 'description', e.target.value)}
                                                    rows={3}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                <button className="add-btn" onClick={() => addItem('experience', { company: '', role: '', duration: '', description: '' })}>
                                    <Plus size={16} /> Add Experience
                                </button>
                                <div className="quick-add">
                                    <span>Quick add:</span>
                                    <button className="quick-add-btn" onClick={() => addItem('experience', {
                                        company: '', role: 'Software Engineer', duration: '', description: ''
                                    })}>+ Software Engineer</button>
                                    <button className="quick-add-btn" onClick={() => addItem('experience', {
                                        company: '', role: 'Frontend Developer', duration: '', description: ''
                                    })}>+ Frontend Dev</button>
                                    <button className="quick-add-btn" onClick={() => addItem('experience', {
                                        company: '', role: 'Intern', duration: '', description: ''
                                    })}>+ Intern</button>
                                    <button className="quick-add-btn" onClick={() => addItem('experience', {
                                        company: '', role: 'Backend Developer', duration: '', description: ''
                                    })}>+ Backend Dev</button>
                                </div>
                            </div>
                        )}
                        {activeTab === 'projects' && (
                            <div className="form-section">
                                <h2 className="section-title">Projects</h2>
                                {resumeData.projects.map((proj, idx) => (
                                    <div key={proj.id} className="array-item">
                                        <button className="remove-btn" onClick={() => removeItem('projects', idx)}>
                                            <Trash2 size={14} />
                                        </button>
                                        <div className="array-item-fields">
                                            <div className="field-half">
                                                <label className="input-label">Title</label>
                                                <input
                                                    className="input-field"
                                                    placeholder="Project Name"
                                                    value={proj.title || ''}
                                                    onChange={(e) => handleArrayChange('projects', idx, 'title', e.target.value)}
                                                />
                                            </div>
                                            <div className="field-half">
                                                <label className="input-label">Tech Stack</label>
                                                <input
                                                    className="input-field"
                                                    placeholder="React, Node.js, MongoDB"
                                                    value={proj.tech || ''}
                                                    onChange={(e) => handleArrayChange('projects', idx, 'tech', e.target.value)}
                                                />
                                            </div>
                                            <div className="field-half">
                                                <div className="ai-section-header">
                                                    <label className="input-label">Link</label>
                                                    <button
                                                        className="ai-btn ai-btn-small"
                                                        onClick={() => openProjectModal(idx)}
                                                    >
                                                        <Wand2 size={12} /> AI Analyze
                                                    </button>
                                                </div>
                                                <input
                                                    className="input-field"
                                                    placeholder="https://github.com/..."
                                                    value={proj.link || ''}
                                                    onChange={(e) => handleArrayChange('projects', idx, 'link', e.target.value)}
                                                />
                                            </div>
                                            <div className="field-full">
                                                <div className="ai-section-header">
                                                    <label className="input-label">Description</label>
                                                    <button
                                                        className="ai-btn ai-btn-small"
                                                        onClick={() => openFixTextModal(proj.description, (val) => handleArrayChange('projects', idx, 'description', val))}
                                                    >
                                                        <Wand2 size={12} /> Fix Text
                                                    </button>
                                                </div>
                                                <textarea
                                                    className="input-textarea"
                                                    placeholder="What the project does..."
                                                    value={proj.description || ''}
                                                    onChange={(e) => handleArrayChange('projects', idx, 'description', e.target.value)}
                                                    rows={3}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                <button className="add-btn" onClick={() => addItem('projects', { title: '', tech: '', link: '', description: '' })}>
                                    <Plus size={16} /> Add Project
                                </button>
                                <div className="quick-add">
                                    <span>Quick add:</span>
                                    <button className="quick-add-btn" onClick={() => addItem('projects', {
                                        title: 'Web App', tech: '', link: '', description: ''
                                    })}>+ Web App</button>
                                    <button className="quick-add-btn" onClick={() => addItem('projects', {
                                        title: 'Mobile App', tech: '', link: '', description: ''
                                    })}>+ Mobile App</button>
                                    <button className="quick-add-btn" onClick={() => addItem('projects', {
                                        title: 'REST API', tech: '', link: '', description: ''
                                    })}>+ API</button>
                                    <button className="quick-add-btn" onClick={() => addItem('projects', {
                                        title: 'Chrome Extension', tech: '', link: '', description: ''
                                    })}>+ Extension</button>
                                </div>
                            </div>
                        )}
                        {activeTab === 'certifications' && (
                            <div className="form-section">
                                <h2 className="section-title">Certifications</h2>
                                {resumeData.certificates.map((cert, idx) => (
                                    <div key={cert.id} className="array-item">
                                        <button className="remove-btn" onClick={() => removeItem('certificates', idx)}>
                                            <Trash2 size={14} />
                                        </button>
                                        <div className="array-item-fields">
                                            <div className="field-half">
                                                <label className="input-label">Certificate Name</label>
                                                <input
                                                    className="input-field"
                                                    placeholder="AWS Solutions Architect"
                                                    value={cert.name || ''}
                                                    onChange={(e) => handleArrayChange('certificates', idx, 'name', e.target.value)}
                                                />
                                            </div>
                                            <div className="field-half">
                                                <label className="input-label">Issuing Organization</label>
                                                <input
                                                    className="input-field"
                                                    placeholder="Amazon Web Services"
                                                    value={cert.issuer || ''}
                                                    onChange={(e) => handleArrayChange('certificates', idx, 'issuer', e.target.value)}
                                                />
                                            </div>
                                            <div className="field-full">
                                                <label className="input-label">Certificate Link (optional)</label>
                                                <input
                                                    className="input-field"
                                                    placeholder="https://credly.com/badge/..."
                                                    value={cert.link || ''}
                                                    onChange={(e) => handleArrayChange('certificates', idx, 'link', e.target.value)}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                <button className="add-btn" onClick={() => addItem('certificates', { name: '', issuer: '', link: '' })}>
                                    <Plus size={16} /> Add Certification
                                </button>
                                <div className="quick-add">
                                    <span>Quick add:</span>
                                    <button className="quick-add-btn" onClick={() => addItem('certificates', {
                                        name: '', issuer: 'Amazon Web Services', link: ''
                                    })}>+ AWS</button>
                                    <button className="quick-add-btn" onClick={() => addItem('certificates', {
                                        name: '', issuer: 'Google Cloud', link: ''
                                    })}>+ Google</button>
                                    <button className="quick-add-btn" onClick={() => addItem('certificates', {
                                        name: '', issuer: 'Coursera', link: ''
                                    })}>+ Coursera</button>
                                    <button className="quick-add-btn" onClick={() => addItem('certificates', {
                                        name: '', issuer: 'Udemy', link: ''
                                    })}>+ Udemy</button>
                                </div>
                                <h2 className="section-title" style={{ marginTop: '32px' }}>Coding Profiles</h2>
                                {resumeData.codingProfiles.map((cp, idx) => (
                                    <div key={cp.id} className="array-item">
                                        <button className="remove-btn" onClick={() => removeItem('codingProfiles', idx)}>
                                            <Trash2 size={14} />
                                        </button>
                                        <div className="array-item-grid">
                                            <input
                                                className="input-field"
                                                placeholder="Platform (e.g., LeetCode)"
                                                value={cp.platform}
                                                onChange={(e) => handleArrayChange('codingProfiles', idx, 'platform', e.target.value)}
                                            />
                                            <input
                                                className="input-field"
                                                placeholder="Profile URL"
                                                value={cp.link}
                                                onChange={(e) => handleArrayChange('codingProfiles', idx, 'link', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                ))}
                                <button className="add-btn" onClick={() => addItem('codingProfiles', { platform: '', link: '' })}>
                                    <Plus size={16} /> Add Profile
                                </button>
                                <div className="quick-add">
                                    <span>Quick add:</span>
                                    <button className="quick-add-btn" onClick={() => addItem('codingProfiles', {
                                        platform: 'LeetCode',
                                        link: ''
                                    })}>+ LeetCode</button>
                                    <button className="quick-add-btn" onClick={() => addItem('codingProfiles', {
                                        platform: 'HackerRank',
                                        link: ''
                                    })}>+ HackerRank</button>
                                    <button className="quick-add-btn" onClick={() => addItem('codingProfiles', {
                                        platform: 'CodeChef',
                                        link: ''
                                    })}>+ CodeChef</button>
                                    <button className="quick-add-btn" onClick={() => addItem('codingProfiles', {
                                        platform: 'Codeforces',
                                        link: ''
                                    })}>+ Codeforces</button>
                                </div>
                            </div>
                        )}

                        {activeTab === 'extras' && (
                            <div className="form-section">
                                <h2 className="section-title">Custom Sections</h2>
                                {resumeData.customSections.map((section, idx) => (
                                    <div key={section.id} className="array-item">
                                        <button className="remove-btn" onClick={() => removeItem('customSections', idx)}>
                                            <Trash2 size={14} />
                                        </button>
                                        <div className="array-item-fields">
                                            <div className="field-full">
                                                <label className="input-label">Section Title</label>
                                                <input
                                                    className="input-field"
                                                    placeholder="Languages, Hobbies, etc."
                                                    value={section.title || ''}
                                                    onChange={(e) => handleArrayChange('customSections', idx, 'title', e.target.value)}
                                                />
                                            </div>
                                            <div className="field-full">
                                                <div className="ai-section-header">
                                                    <label className="input-label">Details</label>
                                                    <button
                                                        className="ai-btn ai-btn-small"
                                                        onClick={() => openFixTextModal(section.description, (val) => handleArrayChange('customSections', idx, 'description', val))}
                                                    >
                                                        <Wand2 size={12} /> Fix Text
                                                    </button>
                                                </div>
                                                <textarea
                                                    className="input-textarea"
                                                    placeholder="Enter details..."
                                                    value={section.description || ''}
                                                    onChange={(e) => handleArrayChange('customSections', idx, 'description', e.target.value)}
                                                    rows={3}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                <button className="add-btn" onClick={() => addItem('customSections', { title: '', description: '' })}>
                                    <Plus size={16} /> Add Section
                                </button>
                                <div className="quick-add">
                                    <span>Quick add:</span>
                                    <button className="quick-add-btn" onClick={() => addItem('customSections', {
                                        title: 'Languages',
                                        description: ''
                                    })}>+ Languages</button>
                                    <button className="quick-add-btn" onClick={() => addItem('customSections', {
                                        title: 'Hobbies & Interests',
                                        description: ''
                                    })}>+ Hobbies</button>
                                    <button className="quick-add-btn" onClick={() => addItem('customSections', {
                                        title: 'Volunteering',
                                        description: ''
                                    })}>+ Volunteering</button>
                                    <button className="quick-add-btn" onClick={() => addItem('customSections', {
                                        title: 'Publications',
                                        description: ''
                                    })}>+ Publications</button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* AI Action Bar */}
                    <div className="ai-action-bar">
                        <div className="ai-group">
                            <span className="ai-group-label">Enhance</span>
                            <div className="ai-buttons">

                                <button className="ai-tool-btn" onClick={() => openAiModal('quantify')} title="Quantify">
                                    <BarChart3 size={16} /> Quantify
                                </button>
                                <button className="ai-tool-btn" onClick={() => openAiModal('tailor')} title="Tailor">
                                    <Target size={16} /> Tailor
                                </button>
                            </div>
                        </div>
                        <div className="ai-group">
                            <span className="ai-group-label">Analyze</span>
                            <div className="ai-buttons">
                                <button className="ai-tool-btn" onClick={() => { openAiModal('ats'); handleGetATSScore(); }} title="ATS Score">
                                    <BarChart3 size={16} /> ATS
                                </button>
                                <button className="ai-tool-btn" onClick={() => openAiModal('compare')} title="Compare">
                                    <Layers size={16} /> Compare
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="editor-footer">
                        <span>Built with ❤️ by BackBenchers</span>
                        <span className="footer-divider">•</span>
                        <span>AI-Powered Resume Builder</span>
                    </div>
                </div>

                {/* 3. Preview Pane (Right) */}
                <div className="layout-preview">
                    <div className="preview-toolbar">
                        <div className="preview-title">Resume Preview</div>
                        <div className="preview-actions">

                            <div className="divider-vertical"></div>
                            <button className="action-btn download-pdf" onClick={handleExportPDF}>
                                <Download size={16} /> PDF
                            </button>
                            <button className="action-btn download-docx" onClick={handleExportDOCX}>
                                <FileText size={16} /> DOCX
                            </button>
                        </div>
                    </div>

                    <div className="preview-content-area">
                        <div className="preview-scroll">
                            <div className="preview-wrapper">
                                <div className="resume-frame">
                                    {renderTemplate(currentTemplate, resumeData)}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* AI Modals */}
            {aiModal && (
                <div className="ai-modal-overlay" onClick={closeAiModal}>
                    <div className="ai-modal" onClick={e => e.stopPropagation()}>
                        {/* Summary Modal */}
                        {aiModal === 'summary' && (
                            <>
                                <div className="ai-modal-header">
                                    <h3><Sparkles size={20} /> Generate Summary</h3>
                                    <button className="ai-modal-close" onClick={closeAiModal}><X size={20} /></button>
                                </div>
                                <div className="ai-modal-content">
                                    {!aiResult && !aiLoading && (
                                        <>
                                            <div className="input-group" style={{ marginBottom: '16px' }}>
                                                <label className="input-label">Your Job Title</label>
                                                <input
                                                    className="input-field"
                                                    placeholder="e.g., Full Stack Developer"
                                                    value={jobTitle}
                                                    onChange={e => setJobTitle(e.target.value)}
                                                />
                                            </div>
                                            <div className="input-group">
                                                <label className="input-label">Keywords & Skills</label>
                                                <textarea
                                                    className="input-textarea"
                                                    placeholder="Enter keywords: React, 3 years experience, team leadership, cloud technologies..."
                                                    value={summaryKeywords}
                                                    onChange={e => setSummaryKeywords(e.target.value)}
                                                    rows={3}
                                                />
                                            </div>
                                        </>
                                    )}
                                    {aiLoading && (
                                        <div className="ai-loading">
                                            <div className="ai-loading-spinner"></div>
                                            <div className="ai-loading-text">Generating 3 summary options...</div>
                                        </div>
                                    )}
                                    {aiError && <div className="ai-error"><AlertCircle size={16} /> {aiError}</div>}
                                    {aiResult && !aiLoading && (
                                        <div className="summary-options">
                                            {aiResult.map((s, idx) => (
                                                <div
                                                    key={s.id}
                                                    className={`summary-option ${selectedSummary === idx ? 'selected' : ''}`}
                                                    onClick={() => setSelectedSummary(idx)}
                                                >
                                                    <span className="summary-option-label">{s.style}</span>
                                                    <p className="summary-option-text">{s.text}</p>
                                                    <div className="summary-option-check"><Check size={12} /></div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <div className="ai-modal-footer">
                                    {!aiResult && !aiLoading && (
                                        <button className="ai-btn" onClick={handleGenerateSummary}>
                                            <Sparkles size={14} /> Generate 3 Versions
                                        </button>
                                    )}
                                    {aiResult && !aiLoading && (
                                        <button
                                            className="ai-btn"
                                            onClick={applySummary}
                                            disabled={selectedSummary === null}
                                        >
                                            <Check size={14} /> Use Selected
                                        </button>
                                    )}
                                </div>
                            </>
                        )}

                        {/* ATS Score Modal */}
                        {aiModal === 'ats' && (
                            <>
                                <div className="ai-modal-header">
                                    <h3><BarChart3 size={20} /> ATS Score Analysis</h3>
                                    <button className="ai-modal-close" onClick={closeAiModal}><X size={20} /></button>
                                </div>
                                <div className="ai-modal-content">
                                    {aiLoading && (
                                        <div className="ai-loading">
                                            <div className="ai-loading-spinner"></div>
                                            <div className="ai-loading-text">Analyzing your resume...</div>
                                        </div>
                                    )}
                                    {aiError && <div className="ai-error"><AlertCircle size={16} /> {aiError}</div>}
                                    {aiResult && !aiLoading && (
                                        <div className="ats-score-container">
                                            <div className="ats-score-circle">
                                                <svg viewBox="0 0 100 100">
                                                    <circle className="ats-score-bg" cx="50" cy="50" r="45" />
                                                    <circle
                                                        className="ats-score-progress"
                                                        cx="50" cy="50" r="45"
                                                        strokeDasharray={`${aiResult.overallScore * 2.83} 283`}
                                                    />
                                                </svg>
                                                <div className="ats-score-value">
                                                    <span className="ats-score-number">{aiResult.overallScore}</span>
                                                    <span className="ats-score-label">ATS Score</span>
                                                </div>
                                            </div>
                                            {aiResult.breakdown && (
                                                <div className="ats-breakdown">
                                                    {Object.entries(aiResult.breakdown).map(([key, val]) => (
                                                        <div key={key} className="ats-breakdown-item">
                                                            <div className="ats-breakdown-item-header">
                                                                <span className="ats-breakdown-item-name">{key}</span>
                                                                <span className="ats-breakdown-item-score">{val.score}</span>
                                                            </div>
                                                            <p className="ats-breakdown-item-feedback">{val.feedback}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                            {aiResult.missingItems && aiResult.missingItems.length > 0 && (
                                                <div className="ats-missing-items" style={{ marginBottom: '20px' }}>
                                                    <h4 style={{ color: '#ef4444', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                                                        <AlertCircle size={16} /> Critical Missing Items
                                                    </h4>
                                                    <div className="skills-tags">
                                                        {aiResult.missingItems.map((item, i) => (
                                                            <span key={i} className="skill-tag" style={{ borderColor: '#ef4444', color: '#ef4444', background: 'rgba(239, 68, 68, 0.1)' }}>
                                                                {item}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                            {aiResult.topImprovements && (
                                                <ul className="ai-suggestions">
                                                    {aiResult.topImprovements.map((tip, i) => (
                                                        <li key={i} className="ai-suggestion-item">
                                                            <Lightbulb size={14} /> {tip}
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </>
                        )}

                        {/* Cover Letter Modal */}
                        {aiModal === 'cover' && (
                            <>
                                <div className="ai-modal-header">
                                    <h3><FileText size={20} /> Cover Letter</h3>
                                    <button className="ai-modal-close" onClick={closeAiModal}><X size={20} /></button>
                                </div>
                                <div className="ai-modal-content">
                                    {aiLoading && (
                                        <div className="ai-loading">
                                            <div className="ai-loading-spinner"></div>
                                            <div className="ai-loading-text">Writing your cover letter...</div>
                                        </div>
                                    )}
                                    {aiError && <div className="ai-error"><AlertCircle size={16} /> {aiError}</div>}
                                    {aiResult && !aiLoading && (
                                        <div className="cover-letter-preview">{aiResult}</div>
                                    )}
                                </div>
                                {aiResult && !aiLoading && (
                                    <div className="ai-modal-footer">
                                        <button className="ai-btn" onClick={() => copyToClipboard(aiResult)}>
                                            <Copy size={14} /> Copy to Clipboard
                                        </button>
                                    </div>
                                )}
                            </>
                        )}

                        {/* Interview Prep Modal */}
                        {aiModal === 'interview' && (
                            <>
                                <div className="ai-modal-header">
                                    <h3><MessageSquare size={20} /> Interview Preparation</h3>
                                    <button className="ai-modal-close" onClick={closeAiModal}><X size={20} /></button>
                                </div>
                                <div className="ai-modal-content">
                                    {aiLoading && (
                                        <div className="ai-loading">
                                            <div className="ai-loading-spinner"></div>
                                            <div className="ai-loading-text">Predicting interview questions...</div>
                                        </div>
                                    )}
                                    {aiError && <div className="ai-error"><AlertCircle size={16} /> {aiError}</div>}
                                    {aiResult && !aiLoading && (
                                        <>
                                            {aiResult.map((q, i) => (
                                                <div key={i} className="interview-question">
                                                    <div className="interview-question-header">
                                                        <span className="interview-question-type">{q.type}</span>
                                                    </div>
                                                    <p className="interview-question-text">{q.question}</p>
                                                    <div className="interview-answer">{q.suggestedAnswer}</div>
                                                    {q.tips && (
                                                        <div className="interview-tip">
                                                            <Lightbulb size={12} /> {q.tips}
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </>
                                    )}
                                </div>
                            </>
                        )}

                        {/* Skills Suggestion Modal */}
                        {aiModal === 'skills' && (
                            <>
                                <div className="ai-modal-header">
                                    <h3><Code size={20} /> Suggested Skills</h3>
                                    <button className="ai-modal-close" onClick={closeAiModal}><X size={20} /></button>
                                </div>
                                <div className="ai-modal-content">
                                    {aiLoading && (
                                        <div className="ai-loading">
                                            <div className="ai-loading-spinner"></div>
                                            <div className="ai-loading-text">Analyzing your profile...</div>
                                        </div>
                                    )}
                                    {aiError && <div className="ai-error"><AlertCircle size={16} /> {aiError}</div>}
                                    {aiResult && !aiLoading && (
                                        <>
                                            {Object.entries(aiResult).map(([category, skills]) => (
                                                <div key={category} style={{ marginBottom: '20px' }}>
                                                    <label className="input-label" style={{ textTransform: 'capitalize' }}>
                                                        {category.replace(/([A-Z])/g, ' $1').trim()}
                                                    </label>
                                                    <div className="skills-tags">
                                                        {skills.map((skill, i) => (
                                                            <button
                                                                key={i}
                                                                className={`skill-tag ${resumeData.skills?.includes(skill) ? 'added' : ''}`}
                                                                onClick={() => addSkillToResume(skill)}
                                                            >
                                                                <Plus size={12} /> {skill}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            ))}
                                        </>
                                    )}
                                </div>
                            </>
                        )}

                        {/* AI Bullets Modal */}
                        {aiModal === 'bullets' && (
                            <>
                                <div className="ai-modal-header">
                                    <h3><Wand2 size={20} /> Generate Experience Bullets</h3>
                                    <button className="ai-modal-close" onClick={closeAiModal}><X size={20} /></button>
                                </div>
                                <div className="ai-modal-content">
                                    {!aiResult && !aiLoading && (
                                        <>
                                            <div className="input-group" style={{ marginBottom: '16px' }}>
                                                <label className="input-label">Job Title</label>
                                                <input
                                                    className="input-field"
                                                    placeholder="e.g., Software Engineer"
                                                    value={bulletJobTitle}
                                                    onChange={e => setBulletJobTitle(e.target.value)}
                                                />
                                            </div>
                                            <div className="input-group">
                                                <label className="input-label">Company</label>
                                                <input
                                                    className="input-field"
                                                    placeholder="e.g., Google"
                                                    value={bulletCompany}
                                                    onChange={e => setBulletCompany(e.target.value)}
                                                />
                                            </div>
                                        </>
                                    )}
                                    {aiLoading && (
                                        <div className="ai-loading">
                                            <div className="ai-loading-spinner"></div>
                                            <div className="ai-loading-text">Generating impactful bullet points...</div>
                                        </div>
                                    )}
                                    {aiError && <div className="ai-error"><AlertCircle size={16} /> {aiError}</div>}
                                    {aiResult && !aiLoading && (
                                        <div className="bullets-preview">
                                            {aiResult.map((bullet, idx) => (
                                                <div key={idx} className="bullet-item">
                                                    <span className="bullet-marker">•</span>
                                                    <span>{bullet}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <div className="ai-modal-footer">
                                    {!aiResult && !aiLoading && (
                                        <button className="ai-btn" onClick={handleGenerateBullets}>
                                            <Wand2 size={14} /> Generate Bullets
                                        </button>
                                    )}
                                    {aiResult && !aiLoading && (
                                        <button className="ai-btn" onClick={applyBullets}>
                                            <Check size={14} /> Apply to Experience
                                        </button>
                                    )}
                                </div>
                            </>
                        )}

                        {/* AI Project Analysis Modal */}
                        {aiModal === 'project' && (
                            <>
                                <div className="ai-modal-header">
                                    <h3><Target size={20} /> Analyze Project</h3>
                                    <button className="ai-modal-close" onClick={closeAiModal}><X size={20} /></button>
                                </div>
                                <div className="ai-modal-content">
                                    {!aiResult && !aiLoading && (
                                        <div className="input-group">
                                            <label className="input-label">GitHub URL or Project Info</label>
                                            <input
                                                className="input-field"
                                                placeholder="https://github.com/username/project"
                                                value={projectUrl}
                                                onChange={e => setProjectUrl(e.target.value)}
                                            />
                                            <p className="section-hint" style={{ marginTop: '8px' }}>
                                                Enter a GitHub URL or describe your project to generate a professional description.
                                            </p>
                                        </div>
                                    )}
                                    {aiLoading && (
                                        <div className="ai-loading">
                                            <div className="ai-loading-spinner"></div>
                                            <div className="ai-loading-text">Analyzing your project...</div>
                                        </div>
                                    )}
                                    {aiError && <div className="ai-error"><AlertCircle size={16} /> {aiError}</div>}
                                    {aiResult && !aiLoading && (
                                        <div className="project-preview">
                                            <div className="project-preview-item">
                                                <label className="input-label">Generated Title</label>
                                                <p className="preview-text">{aiResult.title}</p>
                                            </div>
                                            <div className="project-preview-item">
                                                <label className="input-label">Tech Stack</label>
                                                <p className="preview-text">{aiResult.techStack}</p>
                                            </div>
                                            <div className="project-preview-item">
                                                <label className="input-label">Description</label>
                                                <p className="preview-text">{aiResult.description}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className="ai-modal-footer">
                                    {!aiResult && !aiLoading && (
                                        <button className="ai-btn" onClick={handleAnalyzeProject}>
                                            <Target size={14} /> Analyze Project
                                        </button>
                                    )}
                                    {aiResult && !aiLoading && (
                                        <button className="ai-btn" onClick={applyProjectAnalysis}>
                                            <Check size={14} /> Apply to Project
                                        </button>
                                    )}
                                </div>
                            </>
                        )}

                        {/* Tailor Resume Modal */}
                        {aiModal === 'tailor' && (
                            <>
                                <div className="ai-modal-header">
                                    <h3><Target size={20} /> Tailor Resume</h3>
                                    <button className="ai-modal-close" onClick={closeAiModal}><X size={20} /></button>
                                </div>
                                <div className="ai-modal-content">
                                    {!aiResult && !aiLoading && (
                                        <div className="input-group">
                                            <label className="input-label">Job Description</label>
                                            <textarea
                                                className="input-textarea"
                                                placeholder="Paste the full job description here..."
                                                value={jobDescription}
                                                onChange={e => setJobDescription(e.target.value)}
                                                rows={8}
                                            />
                                        </div>
                                    )}
                                    {aiLoading && (
                                        <div className="ai-loading">
                                            <div className="ai-loading-spinner"></div>
                                            <div className="ai-loading-text">Analyzing job requirements...</div>
                                        </div>
                                    )}
                                    {aiError && <div className="ai-error"><AlertCircle size={16} /> {aiError}</div>}
                                    {aiResult && !aiLoading && (
                                        <div className="tailor-results">
                                            <div className="tailor-score">
                                                <span className="tailor-score-value">{aiResult.matchScore || 0}%</span>
                                                <span className="tailor-score-label">Match Score</span>
                                            </div>
                                            {aiResult.suggestions && (
                                                <div className="tailor-suggestions">
                                                    <label className="input-label">Suggested Improvements</label>
                                                    <ul className="ai-suggestions">
                                                        {aiResult.suggestions.map((s, i) => (
                                                            <li key={i} className="ai-suggestion-item">
                                                                <Lightbulb size={14} /> {s}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                                <div className="ai-modal-footer">
                                    {!aiResult && !aiLoading && (
                                        <button className="ai-btn" onClick={handleTailorResume}>
                                            <Target size={14} /> Analyze & Suggest
                                        </button>
                                    )}
                                </div>
                            </>
                        )}

                        {/* Extract Keywords Modal */}
                        {aiModal === 'keywords' && (
                            <>
                                <div className="ai-modal-header">
                                    <h3><FileCheck size={20} /> Extract Keywords</h3>
                                    <button className="ai-modal-close" onClick={closeAiModal}><X size={20} /></button>
                                </div>
                                <div className="ai-modal-content">
                                    {!aiResult && !aiLoading && (
                                        <div className="input-group">
                                            <label className="input-label">Job Description</label>
                                            <textarea
                                                className="input-textarea"
                                                placeholder="Paste the job description to extract keywords..."
                                                value={jobDescription}
                                                onChange={e => setJobDescription(e.target.value)}
                                                rows={8}
                                            />
                                        </div>
                                    )}
                                    {aiLoading && (
                                        <div className="ai-loading">
                                            <div className="ai-loading-spinner"></div>
                                            <div className="ai-loading-text">Extracting keywords...</div>
                                        </div>
                                    )}
                                    {aiError && <div className="ai-error"><AlertCircle size={16} /> {aiError}</div>}
                                    {aiResult && !aiLoading && (
                                        <div className="keywords-results">
                                            {Object.entries(aiResult).map(([category, keywords]) => (
                                                <div key={category} className="keywords-category">
                                                    <label className="input-label" style={{ textTransform: 'capitalize' }}>
                                                        {category.replace(/([A-Z])/g, ' $1').trim()}
                                                    </label>
                                                    <div className="skills-tags">
                                                        {Array.isArray(keywords) && keywords.map((kw, i) => (
                                                            <button
                                                                key={i}
                                                                className="skill-tag"
                                                                onClick={() => addSkillToResume(kw)}
                                                            >
                                                                <Plus size={12} /> {kw}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <div className="ai-modal-footer">
                                    {!aiResult && !aiLoading && (
                                        <button className="ai-btn" onClick={handleExtractKeywords}>
                                            <FileCheck size={14} /> Extract Keywords
                                        </button>
                                    )}
                                </div>
                            </>
                        )}

                        {/* Compare Resume Modal */}
                        {aiModal === 'compare' && (
                            <>
                                <div className="ai-modal-header">
                                    <h3><Layers size={20} /> Compare Resume</h3>
                                    <button className="ai-modal-close" onClick={closeAiModal}><X size={20} /></button>
                                </div>
                                <div className="ai-modal-content">
                                    {!aiResult && !aiLoading && (
                                        <div className="input-group">
                                            <label className="input-label">Job Description</label>
                                            <textarea
                                                className="input-textarea"
                                                placeholder="Paste the job description to compare..."
                                                value={jobDescription}
                                                onChange={e => setJobDescription(e.target.value)}
                                                rows={8}
                                            />
                                        </div>
                                    )}
                                    {aiLoading && (
                                        <div className="ai-loading">
                                            <div className="ai-loading-spinner"></div>
                                            <div className="ai-loading-text">Comparing your resume...</div>
                                        </div>
                                    )}
                                    {aiError && <div className="ai-error"><AlertCircle size={16} /> {aiError}</div>}
                                    {aiResult && !aiLoading && (
                                        <div className="compare-results">
                                            <div className="compare-score">
                                                <span className="compare-score-value">{aiResult.matchPercentage || 0}%</span>
                                                <span className="compare-score-label">Match</span>
                                            </div>
                                            <div className="compare-grid">
                                                <div className="compare-section matching">
                                                    <label className="input-label">✅ Matching Skills</label>
                                                    <div className="skills-tags">
                                                        {aiResult.matchingSkills?.map((s, i) => (
                                                            <span key={i} className="skill-tag added">{s}</span>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="compare-section missing">
                                                    <label className="input-label">❌ Missing Skills</label>
                                                    <div className="skills-tags">
                                                        {aiResult.missingSkills?.map((s, i) => (
                                                            <button key={i} className="skill-tag" onClick={() => addSkillToResume(s)}>
                                                                <Plus size={12} /> {s}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                            {aiResult.recommendations && (
                                                <div className="compare-recommendations">
                                                    <label className="input-label">Recommendations</label>
                                                    <ul className="ai-suggestions">
                                                        {aiResult.recommendations.map((r, i) => (
                                                            <li key={i} className="ai-suggestion-item">
                                                                <Lightbulb size={14} /> {r}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                                <div className="ai-modal-footer">
                                    {!aiResult && !aiLoading && (
                                        <button className="ai-btn" onClick={handleCompareResume}>
                                            <Layers size={14} /> Compare Now
                                        </button>
                                    )}
                                </div>
                            </>
                        )}

                        {/* Quantify Achievement Modal */}
                        {aiModal === 'quantify' && (
                            <>
                                <div className="ai-modal-header">
                                    <h3><BarChart3 size={20} /> Quantify Achievement</h3>
                                    <button className="ai-modal-close" onClick={closeAiModal}><X size={20} /></button>
                                </div>
                                <div className="ai-modal-content">
                                    {!aiResult && !aiLoading && (
                                        <>
                                            <div className="input-group" style={{ marginBottom: '16px' }}>
                                                <label className="input-label">Original Text</label>
                                                <textarea
                                                    className="input-textarea"
                                                    placeholder="e.g., Improved website performance"
                                                    value={quantifyInputText}
                                                    onChange={e => setQuantifyInputText(e.target.value)}
                                                    rows={3}
                                                />
                                            </div>
                                            <div className="input-group">
                                                <label className="input-label">Context (optional)</label>
                                                <input
                                                    className="input-field"
                                                    placeholder="e.g., e-commerce website, 2 years"
                                                    value={quantifyContext}
                                                    onChange={e => setQuantifyContext(e.target.value)}
                                                />
                                            </div>
                                        </>
                                    )}
                                    {aiLoading && (
                                        <div className="ai-loading">
                                            <div className="ai-loading-spinner"></div>
                                            <div className="ai-loading-text">Adding metrics...</div>
                                        </div>
                                    )}
                                    {aiError && <div className="ai-error"><AlertCircle size={16} /> {aiError}</div>}
                                    {aiResult && !aiLoading && (
                                        <div className="quantify-result">
                                            <label className="input-label">Quantified Version</label>
                                            <div className="quantify-text">{aiResult}</div>
                                            <button className="ai-btn" style={{ marginTop: '16px' }} onClick={() => {
                                                navigator.clipboard.writeText(aiResult);
                                            }}>
                                                <Copy size={14} /> Copy to Clipboard
                                            </button>
                                        </div>
                                    )}
                                </div>
                                <div className="ai-modal-footer">
                                    {!aiResult && !aiLoading && (
                                        <button className="ai-btn" onClick={handleQuantify}>
                                            <BarChart3 size={14} /> Quantify
                                        </button>
                                    )}
                                </div>
                            </>
                        )}


                        {/* Categorize Skills Modal */}
                        {aiModal === 'categorize' && (
                            <>
                                <div className="ai-modal-header">
                                    <h3><Wand2 size={20} /> Categorize Skills</h3>
                                    <button className="ai-modal-close" onClick={closeAiModal}><X size={20} /></button>
                                </div>
                                <div className="ai-modal-content">
                                    {!aiResult && !aiLoading && (
                                        <div className="ai-loading-text">No categories found.</div>
                                    )}
                                    {aiLoading && (
                                        <div className="ai-loading">
                                            <div className="ai-loading-spinner"></div>
                                            <div className="ai-loading-text">Categorizing skills...</div>
                                        </div>
                                    )}
                                    {aiError && <div className="ai-error"><AlertCircle size={16} /> {aiError}</div>}
                                    {aiResult && !aiLoading && (
                                        <div className="categorize-options">
                                            <p className="input-label" style={{ marginBottom: '10px' }}>Select a format:</p>

                                            <div className="category-option" onClick={() => {
                                                setResumeData(prev => ({ ...prev, skills: aiResult.byType }));
                                                closeAiModal();
                                            }}>
                                                <div className="category-header">
                                                    <strong>By Type</strong>
                                                    <span className="category-preview">{aiResult.byType.substring(0, 60)}...</span>
                                                </div>
                                            </div>

                                            <div className="category-option" onClick={() => {
                                                setResumeData(prev => ({ ...prev, skills: aiResult.byExpertise }));
                                                closeAiModal();
                                            }}>
                                                <div className="category-header">
                                                    <strong>By Expertise</strong>
                                                    <span className="category-preview">{aiResult.byExpertise.substring(0, 60)}...</span>
                                                </div>
                                            </div>

                                            <div className="category-option" onClick={() => {
                                                setResumeData(prev => ({ ...prev, skills: aiResult.simple }));
                                                closeAiModal();
                                            }}>
                                                <div className="category-header">
                                                    <strong>Simple List</strong>
                                                    <span className="category-preview">{aiResult.simple.substring(0, 60)}...</span>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </>
                        )}

                        {/* Fix Text Modal */}
                        {aiModal === 'fixtext' && (
                            <>
                                <div className="ai-modal-header">
                                    <h3><Wand2 size={20} /> Fix Grammar & Tone</h3>
                                    <button className="ai-modal-close" onClick={closeAiModal}><X size={20} /></button>
                                </div>
                                <div className="ai-modal-content">
                                    {!aiResult && !aiLoading && (
                                        <div className="input-group">
                                            <label className="input-label">Text to Improve</label>
                                            <textarea
                                                className="input-textarea"
                                                placeholder="Paste any text to improve grammar and tone..."
                                                value={textToFix}
                                                onChange={e => setTextToFix(e.target.value)}
                                                rows={5}
                                            />
                                        </div>
                                    )}
                                    {aiLoading && (
                                        <div className="ai-loading">
                                            <div className="ai-loading-spinner"></div>
                                            <div className="ai-loading-text">Improving text...</div>
                                        </div>
                                    )}
                                    {aiError && <div className="ai-error"><AlertCircle size={16} /> {aiError}</div>}
                                    {aiResult && !aiLoading && (
                                        <div className="fixtext-result">
                                            <label className="input-label">Improved Version</label>
                                            <div className="fixtext-text">{aiResult}</div>
                                            <button className="ai-btn" style={{ marginTop: '16px' }} onClick={() => {
                                                navigator.clipboard.writeText(aiResult);
                                            }}>
                                                <Copy size={14} /> Copy to Clipboard
                                            </button>
                                        </div>
                                    )}
                                </div>
                                <div className="ai-modal-footer">
                                    {!aiResult && !aiLoading && (
                                        <button className="ai-btn" onClick={handleFixText}>
                                            <Wand2 size={14} /> Fix Text
                                        </button>
                                    )}
                                    {aiResult && !aiLoading && fixUpdateCallback && (
                                        <button className="ai-btn" onClick={handleApplyFixText}>
                                            <Check size={14} /> Apply Fix
                                        </button>
                                    )}
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

// Personal Tab Component
function PersonalTab({ data, onChange, onOpenSummaryAI, onOpenFixText }) {
    return (
        <div className="form-section">
            <div className="section-header">
                <h2 className="section-title">Personal Details</h2>
                <div className="header-actions">
                    {/* AI Summary Button */}
                </div>
            </div>

            <div className="form-grid">
                <SmartInputField
                    label="Full Name"
                    value={data.fullName}
                    onChange={(v) => onChange('fullName', v)}
                    placeholder="John Doe"
                    fieldType="name"
                />
                <SmartInputField
                    label="Email"
                    type="email"
                    value={data.email}
                    onChange={(v) => onChange('email', v)}
                    placeholder="john@example.com"
                    fieldType="email"
                />
                <SmartInputField
                    label="Phone"
                    value={data.phone}
                    onChange={(v) => onChange('phone', v)}
                    placeholder="+91 98765 43210"
                    fieldType="text"
                />
                <SmartInputField
                    label="Location"
                    value={data.location}
                    onChange={(v) => onChange('location', v)}
                    placeholder="City, Country"
                    fieldType="name"
                />
            </div>

            <div className="form-full">
                <div className="ai-section-header">
                    <label className="input-label">Professional Summary</label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <button className="ai-btn ai-btn-small" onClick={() => onOpenFixText(data.summary)}>
                            <Wand2 size={12} /> Fix Text
                        </button>
                        <button className="ai-btn ai-btn-small" onClick={onOpenSummaryAI}>
                            <Sparkles size={12} /> Generate
                        </button>
                    </div>
                </div>
                <textarea
                    className="input-textarea"
                    value={data.summary}
                    onChange={(e) => onChange('summary', e.target.value)}
                    placeholder="Brief overview of your professional background and goals..."
                    rows={4}
                />
            </div>
        </div>
    );
}

// Smart Input Field Component with inline fix popup
function SmartInputField({ label, value, onChange, placeholder, type = 'text', fieldType = 'text' }) {
    const [showFix, setShowFix] = useState(false);
    const [issue, setIssue] = useState(null);

    const checkForIssues = (text) => {
        const detected = detectTextIssue(text, fieldType);
        setIssue(detected);
        setShowFix(!!detected);
    };

    const handleBlur = () => {
        checkForIssues(value);
    };

    const handleFix = () => {
        if (issue && issue.fix) {
            onChange(issue.fix());
            setShowFix(false);
            setIssue(null);
        }
    };

    // Check on value change
    useEffect(() => {
        if (value) {
            const detected = detectTextIssue(value, fieldType);
            setIssue(detected);
            setShowFix(!!detected);
        } else {
            setShowFix(false);
            setIssue(null);
        }
    }, [value, fieldType]);

    return (
        <div className="input-group">
            <label className="input-label">{label}</label>
            <div className="smart-input-wrapper">
                <input
                    type={type}
                    className={`input-field ${showFix ? 'has-issue' : ''}`}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onBlur={handleBlur}
                    placeholder={placeholder}
                />
                {showFix && issue && issue.fix && (
                    <button
                        className="inline-fix-btn"
                        onClick={handleFix}
                        title={issue.message}
                    >
                        <Wand2 size={12} /> Fix
                    </button>
                )}
                {showFix && issue && !issue.fix && (
                    <span className="inline-warning" title={issue.message}>
                        ⚠️
                    </span>
                )}
            </div>
        </div>
    );
}

// Basic Input Field Component (for fields without smart validation)
function InputField({ label, value, onChange, placeholder, type = 'text' }) {
    return (
        <div className="input-group">
            <label className="input-label">{label}</label>
            <input
                type={type}
                className="input-field"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
            />
        </div>
    );
}

// Array Section Component (for repeatable items)
function ArraySection({ title, items, fields, onAdd, onChange, onRemove }) {
    return (
        <div className="form-section">
            <h2 className="section-title">{title}</h2>
            {items.map((item, idx) => (
                <div key={item.id} className="array-item">
                    <button className="remove-btn" onClick={() => onRemove(idx)}>
                        <Trash2 size={14} />
                    </button>
                    <div className="array-item-fields">
                        {fields.map((field) => (
                            <div key={field.name} className={field.type === 'textarea' ? 'field-full' : 'field-half'}>
                                <label className="input-label">{field.label}</label>
                                {field.type === 'textarea' ? (
                                    <textarea
                                        className="input-textarea"
                                        placeholder={field.placeholder}
                                        value={item[field.name] || ''}
                                        onChange={(e) => onChange(idx, field.name, e.target.value)}
                                        rows={3}
                                    />
                                ) : (
                                    <input
                                        className="input-field"
                                        placeholder={field.placeholder}
                                        value={item[field.name] || ''}
                                        onChange={(e) => onChange(idx, field.name, e.target.value)}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            ))}
            <button className="add-btn" onClick={onAdd}>
                <Plus size={16} /> Add {title.replace(/s$/, '')}
            </button>
        </div>
    );
}
