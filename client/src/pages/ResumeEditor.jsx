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
    ChevronDown
} from 'lucide-react';
import NavBar from '../components/NavBar';
import { TEMPLATES, getTemplateById, TEMPLATE_CATEGORIES } from '../templates';
import { renderTemplate } from '../templates/renderer';
import { generatePDF, generateDOCX } from '../utils/export';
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

    return (
        <div className="editor-page">
            <NavBar />

            <div className="editor-layout">
                {/* Editor Pane */}
                <div className="editor-pane">
                    {/* Tabs */}
                    <div className="editor-tabs">
                        {TABS.map((tab) => (
                            <button
                                key={tab.id}
                                className={`editor-tab ${activeTab === tab.id ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab.id)}
                            >
                                <tab.icon size={16} />
                                <span>{tab.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Form Content */}
                    <div className="editor-content">
                        {activeTab === 'personal' && (
                            <PersonalTab
                                data={resumeData}
                                onChange={handleInputChange}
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
                                <textarea
                                    className="input-textarea"
                                    placeholder="JavaScript, React, Node.js, Python, AWS, Docker..."
                                    value={resumeData.skills}
                                    onChange={(e) => handleInputChange('skills', e.target.value)}
                                />
                            </div>
                        )}
                        {activeTab === 'experience' && (
                            <ArraySection
                                title="Work Experience"
                                items={resumeData.experience}
                                fields={[
                                    { name: 'company', label: 'Company', placeholder: 'Company Name' },
                                    { name: 'role', label: 'Role', placeholder: 'Software Engineer' },
                                    { name: 'duration', label: 'Duration', placeholder: 'Jan 2023 - Present' },
                                    { name: 'description', label: 'Description', placeholder: 'Key responsibilities and achievements...', type: 'textarea' },
                                ]}
                                onAdd={() => addItem('experience', { company: '', role: '', duration: '', description: '' })}
                                onChange={(idx, field, val) => handleArrayChange('experience', idx, field, val)}
                                onRemove={(idx) => removeItem('experience', idx)}
                            />
                        )}
                        {activeTab === 'projects' && (
                            <ArraySection
                                title="Projects"
                                items={resumeData.projects}
                                fields={[
                                    { name: 'title', label: 'Title', placeholder: 'Project Name' },
                                    { name: 'tech', label: 'Tech Stack', placeholder: 'React, Node.js, MongoDB' },
                                    { name: 'link', label: 'Link', placeholder: 'https://github.com/...' },
                                    { name: 'description', label: 'Description', placeholder: 'What the project does...', type: 'textarea' },
                                ]}
                                onAdd={() => addItem('projects', { title: '', tech: '', link: '', description: '' })}
                                onChange={(idx, field, val) => handleArrayChange('projects', idx, field, val)}
                                onRemove={(idx) => removeItem('projects', idx)}
                            />
                        )}
                        {activeTab === 'certifications' && (
                            <div className="form-section">
                                <h2 className="section-title">Certifications</h2>
                                {resumeData.certificates.map((cert, idx) => (
                                    <div key={cert.id} className="array-item">
                                        <button className="remove-btn" onClick={() => removeItem('certificates', idx)}>
                                            <Trash2 size={14} />
                                        </button>
                                        <div className="array-item-grid">
                                            <input
                                                className="input-field"
                                                placeholder="Certificate Name"
                                                value={cert.name}
                                                onChange={(e) => handleArrayChange('certificates', idx, 'name', e.target.value)}
                                            />
                                            <input
                                                className="input-field"
                                                placeholder="Issuing Organization"
                                                value={cert.issuer}
                                                onChange={(e) => handleArrayChange('certificates', idx, 'issuer', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                ))}
                                <button className="add-btn" onClick={() => addItem('certificates', { name: '', issuer: '' })}>
                                    <Plus size={16} /> Add Certification
                                </button>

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
                            </div>
                        )}

                        {activeTab === 'extras' && (
                            <ArraySection
                                title="Custom Sections"
                                items={resumeData.customSections}
                                fields={[
                                    { name: 'title', label: 'Section Title', placeholder: 'Languages, Hobbies, etc.' },
                                    { name: 'description', label: 'Details', placeholder: 'Enter details...', type: 'textarea' },
                                ]}
                                onAdd={() => addItem('customSections', { title: '', description: '' })}
                                onChange={(idx, field, val) => handleArrayChange('customSections', idx, field, val)}
                                onRemove={(idx) => removeItem('customSections', idx)}
                            />
                        )}
                    </div>

                    {/* Action Bar */}
                    <div className="action-bar">
                        <div className="template-selector">
                            <button
                                className="template-selector-btn"
                                onClick={() => setTemplateSelectorOpen(!templateSelectorOpen)}
                            >
                                <span>{template?.name || 'Select Template'}</span>
                                <ChevronDown size={16} />
                            </button>
                            {templateSelectorOpen && (
                                <div className="template-dropdown">
                                    {TEMPLATES.map(t => (
                                        <button
                                            key={t.id}
                                            className={`template-option ${currentTemplate === t.id ? 'active' : ''}`}
                                            onClick={() => {
                                                setCurrentTemplate(t.id);
                                                setTemplateSelectorOpen(false);
                                            }}
                                        >
                                            <span className="template-option-dot" style={{ background: t.color }}></span>
                                            {t.name}
                                            {currentTemplate === t.id && <Check size={14} />}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                        <div className="export-buttons">
                            <button className="export-btn secondary" onClick={handleExportDOCX}>
                                <FileText size={16} /> DOCX
                            </button>
                            <button className="export-btn primary" onClick={handleExportPDF}>
                                <Download size={16} /> PDF
                            </button>
                        </div>
                    </div>
                </div>

                {/* Preview Pane */}
                <div className="preview-pane">
                    <div className="preview-bg"></div>
                    <div className="preview-scroll">
                        <div className="preview-wrapper">
                            <div className="resume-frame">
                                {renderTemplate(currentTemplate, resumeData)}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* LinkedIn Modal Removed */}
        </div>
    );
}

// Personal Tab Component
function PersonalTab({ data, onChange }) {
    return (
        <div className="form-section">
            <div className="section-header">
                <h2 className="section-title">Personal Details</h2>
                <div className="header-actions">
                    {/* Buttons removed for production */}
                </div>
            </div>

            <div className="form-grid">
                <InputField
                    label="Full Name"
                    value={data.fullName}
                    onChange={(v) => onChange('fullName', v)}
                    placeholder="John Doe"
                />
                <InputField
                    label="Email"
                    type="email"
                    value={data.email}
                    onChange={(v) => onChange('email', v)}
                    placeholder="john@example.com"
                />
                <InputField
                    label="Phone"
                    value={data.phone}
                    onChange={(v) => onChange('phone', v)}
                    placeholder="+91 98765 43210"
                />
                <InputField
                    label="Location"
                    value={data.location}
                    onChange={(v) => onChange('location', v)}
                    placeholder="City, Country"
                />
            </div>

            <div className="form-full">
                <label className="input-label">Professional Summary</label>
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

// Input Field Component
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
