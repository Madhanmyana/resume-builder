import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Search,
    Layers,
    Briefcase,
    Sparkles,
    Palette,
    Minus,
    Award,
    Code,
    ArrowRight,
    Check
} from 'lucide-react';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import { TEMPLATES, TEMPLATE_CATEGORIES, getTemplatesByCategory } from '../templates';
import { renderTemplate } from '../templates/renderer';
import './TemplateGallery.css';

const CATEGORY_ICONS = {
    Layers,
    Briefcase,
    Sparkles,
    Palette,
    Minus,
    Award,
    Code,
};

// Sample data for template previews
const PREVIEW_DATA = {
    fullName: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    summary: 'Senior Full Stack Developer with 5+ years of experience building scalable applications. Expertise in React and Cloud Architecture.',
    skills: 'JavaScript, TypeScript, React, Node.js, Next.js, AWS, Docker, PostgreSQL',
    education: [
        { id: 1, school: 'University of Technology', degree: 'Master of Computer Science', year: '2018-2020', grade: '3.9 GPA' }
    ],
    experience: [
        {
            id: 1,
            company: 'Tech Giants Inc.',
            role: 'Senior Software Engineer',
            duration: '2021-Present',
            description: '• Led team to rebuild payment engine, reducing latency by 40%.\n• Architected microservices handling 50k+ requests/sec.'
        },
        {
            id: 2,
            company: 'Startup Innovations',
            role: 'Full Stack Developer',
            duration: '2019-2021',
            description: '• Launched flagship SaaS product using React and Firebase.\n• Implemented real-time collaboration features.'
        }
    ],
    projects: [
        { id: 1, title: 'E-Commerce Platform', tech: 'Next.js, Stripe', link: 'github.com/johndoe/shop', description: 'Multi-vendor marketplace with real-time inventory.' }
    ],
    certificates: [
        { id: 1, name: 'AWS Solutions Architect', issuer: 'Amazon' }
    ],
    socialLinks: [
        { id: 1, label: 'LinkedIn', link: 'linkedin.com/in/johndoe', showIcon: true },
        { id: 2, label: 'GitHub', link: 'github.com/johndoe', showIcon: true }
    ],
    codingProfiles: [],
    customSections: []
};

// Real template preview component - renders actual template scaled down
function RealTemplatePreview({ templateId }) {
    return (
        <div className="real-template-preview">
            <div className="template-scale-wrapper">
                {renderTemplate(templateId, PREVIEW_DATA)}
            </div>
        </div>
    );
}

// Unique preview component for each individual template
function TemplatePreview({ templateId }) {
    // Professional templates (5 unique layouts)
    if (templateId === 'professional-classic') {
        return (
            <div className="preview-content">
                <div className="pv-name-center serif">JOHN DOE</div>
                <div className="pv-contact">john@email.com • +91 98765 • Hyderabad</div>
                <div className="pv-divider-thick"></div>
                <div className="pv-section-underline">PROFESSIONAL SUMMARY</div>
                <div className="pv-line w-100"></div>
                <div className="pv-line w-90"></div>
                <div className="pv-section-underline">EXPERIENCE</div>
                <div className="pv-row"><span className="pv-bold">Software Engineer</span><span>2023</span></div>
            </div>
        );
    }
    if (templateId === 'professional-corporate') {
        return (
            <div className="preview-content pv-two-col">
                <div className="pv-sidebar">
                    <div className="pv-name-small">JOHN DOE</div>
                    <div className="pv-section-sm">Skills</div>
                    <div className="pv-chip-sm">React</div>
                    <div className="pv-chip-sm">Node</div>
                    <div className="pv-section-sm">Links</div>
                    <div className="pv-text-xs">GitHub</div>
                </div>
                <div className="pv-main">
                    <div className="pv-section-bar">Experience</div>
                    <div className="pv-bold-sm">Software Engineer</div>
                    <div className="pv-text-xs">TechCorp • 2023</div>
                    <div className="pv-line w-90"></div>
                </div>
            </div>
        );
    }
    if (templateId === 'professional-executive') {
        return (
            <div className="preview-content">
                <div className="pv-name-left bold">JOHN DOE</div>
                <div className="pv-contact-left">john@email.com | +91 98765</div>
                <div className="pv-section-double">EXECUTIVE SUMMARY</div>
                <div className="pv-line w-100"></div>
                <div className="pv-section-double">LEADERSHIP EXPERIENCE</div>
                <div className="pv-row"><span className="pv-bold">Director</span><span>2020-2023</span></div>
                <div className="pv-text-xs">Led team of 50+ engineers</div>
            </div>
        );
    }
    if (templateId === 'professional-traditional') {
        return (
            <div className="preview-content">
                <div className="pv-name-center">John Doe</div>
                <div className="pv-contact">email@example.com • Phone • Location</div>
                <div className="pv-section-caps">OBJECTIVE</div>
                <div className="pv-line w-100"></div>
                <div className="pv-section-caps">EDUCATION</div>
                <div className="pv-row"><span>IIT Hyderabad</span><span>2024</span></div>
                <div className="pv-section-caps">EXPERIENCE</div>
                <div className="pv-row"><span className="pv-bold">Engineer</span><span>2023</span></div>
            </div>
        );
    }
    if (templateId === 'professional-formal') {
        return (
            <div className="preview-content pv-border">
                <div className="pv-name-center serif bold">JOHN DOE</div>
                <div className="pv-contact-formal">john@email.com | +91 98765 | Hyderabad</div>
                <div className="pv-divider"></div>
                <div className="pv-section-formal">Summary</div>
                <div className="pv-line w-100"></div>
                <div className="pv-section-formal">Qualifications</div>
                <div className="pv-bullet">• 5+ years experience</div>
                <div className="pv-bullet">• B.Tech from IIT</div>
            </div>
        );
    }

    // Modern templates (5 unique layouts)
    if (templateId === 'modern-contemporary') {
        return (
            <div className="preview-content">
                <div className="pv-name-bold">JOHN DOE</div>
                <div className="pv-contact">john@email.com • +91 98765</div>
                <div className="pv-bar-section"><div className="pv-bar"></div><span>ABOUT ME</span></div>
                <div className="pv-line w-100"></div>
                <div className="pv-bar-section"><div className="pv-bar"></div><span>SKILLS</span></div>
                <div className="pv-chips"><span>React</span><span>Node</span><span>Python</span></div>
            </div>
        );
    }
    if (templateId === 'modern-sleek') {
        return (
            <div className="preview-content">
                <div className="pv-name-xl">John Doe</div>
                <div className="pv-tagline">Full Stack Developer</div>
                <div className="pv-contact-icons">📧 john@email.com  📱 98765</div>
                <div className="pv-section-line">Experience</div>
                <div className="pv-row"><span className="pv-bold">SDE at Tech</span><span>2023</span></div>
                <div className="pv-section-line">Skills</div>
                <div className="pv-chips-round"><span>React</span><span>AWS</span></div>
            </div>
        );
    }
    if (templateId === 'modern-bold') {
        return (
            <div className="preview-content">
                <div className="pv-name-huge">JOHN</div>
                <div className="pv-name-huge-sub">DOE</div>
                <div className="pv-contact-sm">Software Engineer</div>
                <div className="pv-divider-accent"></div>
                <div className="pv-section-bold">EXPERIENCE</div>
                <div className="pv-bold-sm">Senior Developer</div>
                <div className="pv-text-xs">TechCorp • 3 years</div>
            </div>
        );
    }
    if (templateId === 'modern-dynamic') {
        return (
            <div className="preview-content pv-gradient-header">
                <div className="pv-header-block">
                    <div className="pv-name-white">JOHN DOE</div>
                    <div className="pv-contact-white">Developer</div>
                </div>
                <div className="pv-section-accent">Skills</div>
                <div className="pv-chips"><span>JavaScript</span><span>Python</span></div>
                <div className="pv-section-accent">Experience</div>
                <div className="pv-bold-sm">Software Engineer</div>
            </div>
        );
    }
    if (templateId === 'modern-fresh') {
        return (
            <div className="preview-content pv-rounded">
                <div className="pv-name-center fresh">John Doe</div>
                <div className="pv-contact">john@email.com</div>
                <div className="pv-card-section">
                    <div className="pv-card-title">About</div>
                    <div className="pv-line w-90"></div>
                </div>
                <div className="pv-card-section">
                    <div className="pv-card-title">Skills</div>
                    <div className="pv-chips-pill"><span>React</span><span>Node</span></div>
                </div>
            </div>
        );
    }

    // Creative templates (5 unique layouts)
    if (templateId === 'creative-artistic') {
        return (
            <div className="preview-content">
                <div className="pv-header-artistic">
                    <div className="pv-name-large">JOHN DOE</div>
                    <div className="pv-tagline">Creative Developer</div>
                </div>
                <div className="pv-timeline">
                    <div className="pv-section-sm">Experience</div>
                    <div className="pv-timeline-item"><div className="pv-dot"></div><span>SDE • 2023</span></div>
                    <div className="pv-timeline-item"><div className="pv-dot"></div><span>Intern • 2022</span></div>
                </div>
            </div>
        );
    }
    if (templateId === 'creative-designer') {
        return (
            <div className="preview-content pv-designer">
                <div className="pv-name-designer">John Doe</div>
                <div className="pv-title-designer">UI/UX Designer</div>
                <div className="pv-section-icon">🎨 Portfolio</div>
                <div className="pv-line w-80"></div>
                <div className="pv-section-icon">💼 Experience</div>
                <div className="pv-bold-sm">Lead Designer</div>
            </div>
        );
    }
    if (templateId === 'creative-colorful') {
        return (
            <div className="preview-content pv-colorful">
                <div className="pv-name-color">JOHN DOE</div>
                <div className="pv-badges">
                    <span className="pv-badge-1">Developer</span>
                    <span className="pv-badge-2">Designer</span>
                </div>
                <div className="pv-section-wave">Skills</div>
                <div className="pv-chips-color"><span>React</span><span>Figma</span></div>
            </div>
        );
    }
    if (templateId === 'creative-unique') {
        return (
            <div className="preview-content pv-unique">
                <div className="pv-avatar">JD</div>
                <div className="pv-name-center">John Doe</div>
                <div className="pv-contact-center">Full Stack Dev</div>
                <div className="pv-section-center">Projects</div>
                <div className="pv-project-box">E-Commerce App</div>
                <div className="pv-project-box">Portfolio Site</div>
            </div>
        );
    }
    if (templateId === 'creative-portfolio') {
        return (
            <div className="preview-content pv-portfolio">
                <div className="pv-name-left bold">JOHN DOE</div>
                <div className="pv-text-xs">Portfolio Developer</div>
                <div className="pv-grid-preview">
                    <div className="pv-grid-item"></div>
                    <div className="pv-grid-item"></div>
                    <div className="pv-grid-item"></div>
                </div>
                <div className="pv-links-row"><span>GitHub</span><span>Dribbble</span></div>
            </div>
        );
    }

    // Minimal templates (5 unique layouts)
    if (templateId === 'minimal-clean') {
        return (
            <div className="preview-content pv-clean">
                <div className="pv-name-center light">John Doe</div>
                <div className="pv-contact-center">john@email.com • +91 98765</div>
                <div className="pv-section-min">Summary</div>
                <div className="pv-line w-100"></div>
                <div className="pv-section-min">Experience</div>
                <div className="pv-row"><span>Software Engineer</span><span>2023</span></div>
            </div>
        );
    }
    if (templateId === 'minimal-simple') {
        return (
            <div className="preview-content pv-simple">
                <div className="pv-name-left">John Doe</div>
                <div className="pv-contact-left">john@email.com</div>
                <div className="pv-space"></div>
                <div className="pv-section-dash">Experience</div>
                <div className="pv-text-sm">Software Engineer at TechCorp</div>
                <div className="pv-section-dash">Education</div>
                <div className="pv-text-sm">B.Tech, IIT</div>
            </div>
        );
    }
    if (templateId === 'minimal-elegant') {
        return (
            <div className="preview-content pv-elegant">
                <div className="pv-name-center italic">John Doe</div>
                <div className="pv-divider-thin"></div>
                <div className="pv-contact-center">john@email.com</div>
                <div className="pv-section-elegant">Experience</div>
                <div className="pv-row"><span className="pv-bold">Engineer</span><span>2023</span></div>
                <div className="pv-section-elegant">Skills</div>
                <div className="pv-text-center">React, Node, Python</div>
            </div>
        );
    }
    if (templateId === 'minimal-zen') {
        return (
            <div className="preview-content pv-zen">
                <div className="pv-space-lg"></div>
                <div className="pv-name-center zen">John Doe</div>
                <div className="pv-contact-center">Developer</div>
                <div className="pv-space"></div>
                <div className="pv-section-zen">work</div>
                <div className="pv-text-center">Software Engineer</div>
            </div>
        );
    }
    if (templateId === 'minimal-whitespace') {
        return (
            <div className="preview-content pv-whitespace">
                <div className="pv-name-left spaced">JOHN DOE</div>
                <div className="pv-space-md"></div>
                <div className="pv-text-xs">john@email.com</div>
                <div className="pv-space-md"></div>
                <div className="pv-section-simple">Experience</div>
                <div className="pv-text-sm">Software Engineer</div>
            </div>
        );
    }

    // Executive templates (5 unique layouts)
    if (templateId === 'executive-leadership') {
        return (
            <div className="preview-content pv-exec">
                <div className="pv-exec-header">
                    <div className="pv-name-exec">JOHN DOE</div>
                    <div className="pv-contact-exec">john@email.com | +91 98765</div>
                </div>
                <div className="pv-section-exec">EXECUTIVE SUMMARY</div>
                <div className="pv-line w-100"></div>
                <div className="pv-section-exec">LEADERSHIP</div>
                <div className="pv-row"><span className="pv-bold">CEO</span><span>2020-2023</span></div>
            </div>
        );
    }
    if (templateId === 'executive-senior') {
        return (
            <div className="preview-content">
                <div className="pv-name-center serif">JOHN DOE</div>
                <div className="pv-title-center">Senior Software Architect</div>
                <div className="pv-divider-double"></div>
                <div className="pv-section-senior">Career Highlights</div>
                <div className="pv-bullet">• Led $10M project</div>
                <div className="pv-bullet">• 15+ years experience</div>
            </div>
        );
    }
    if (templateId === 'executive-director') {
        return (
            <div className="preview-content pv-director">
                <div className="pv-name-large serif">JOHN DOE</div>
                <div className="pv-title-director">Director of Engineering</div>
                <div className="pv-contact-sm">john@email.com</div>
                <div className="pv-section-director">Experience</div>
                <div className="pv-entry-director">
                    <span className="pv-bold">VP Engineering</span>
                    <span>2018-2023</span>
                </div>
            </div>
        );
    }
    if (templateId === 'executive-manager') {
        return (
            <div className="preview-content">
                <div className="pv-name-left bold">JOHN DOE</div>
                <div className="pv-contact-left">Engineering Manager</div>
                <div className="pv-section-bar-exec">Team Management</div>
                <div className="pv-text-sm">Managed 20+ engineers</div>
                <div className="pv-section-bar-exec">Achievements</div>
                <div className="pv-bullet">• Reduced costs by 40%</div>
            </div>
        );
    }
    if (templateId === 'executive-expert') {
        return (
            <div className="preview-content pv-expert">
                <div className="pv-name-center">JOHN DOE</div>
                <div className="pv-title-center">Industry Expert</div>
                <div className="pv-section-expert">Expertise</div>
                <div className="pv-expertise-tags">
                    <span>Cloud Architecture</span>
                    <span>AI/ML</span>
                </div>
                <div className="pv-section-expert">Publications</div>
                <div className="pv-text-xs">5 papers, 3 patents</div>
            </div>
        );
    }

    // Technical templates (5 unique layouts)
    if (templateId === 'technical-developer') {
        return (
            <div className="preview-content pv-tech">
                <div className="pv-name-mono">JOHN DOE</div>
                <div className="pv-contact">john@email.com | +91 98765</div>
                <div className="pv-links-tech"><span>GitHub</span><span>LeetCode</span></div>
                <div className="pv-section-tech">TECH STACK</div>
                <div className="pv-code-chips"><code>React</code><code>Node</code><code>Python</code></div>
                <div className="pv-section-tech">PROJECTS</div>
                <div className="pv-bold-sm">E-Commerce App</div>
            </div>
        );
    }
    if (templateId === 'technical-engineer') {
        return (
            <div className="preview-content">
                <div className="pv-name-left bold">JOHN DOE</div>
                <div className="pv-contact-left">Software Engineer</div>
                <div className="pv-section-eng">Languages</div>
                <div className="pv-skill-bars">
                    <div className="pv-skill-bar"><span>Python</span><div className="pv-bar-fill w-90"></div></div>
                    <div className="pv-skill-bar"><span>Java</span><div className="pv-bar-fill w-80"></div></div>
                </div>
                <div className="pv-section-eng">Experience</div>
                <div className="pv-bold-sm">Backend Engineer</div>
            </div>
        );
    }
    if (templateId === 'technical-itpro') {
        return (
            <div className="preview-content pv-itpro">
                <div className="pv-name-center">JOHN DOE</div>
                <div className="pv-title-center">IT Professional</div>
                <div className="pv-section-it">Certifications</div>
                <div className="pv-cert-badges"><span>AWS</span><span>Azure</span></div>
                <div className="pv-section-it">Infrastructure</div>
                <div className="pv-text-sm">Kubernetes, Docker, Terraform</div>
            </div>
        );
    }
    if (templateId === 'technical-data') {
        return (
            <div className="preview-content pv-data">
                <div className="pv-name-left">JOHN DOE</div>
                <div className="pv-title-left">Data Scientist</div>
                <div className="pv-section-data">Tools</div>
                <div className="pv-code-chips"><code>Python</code><code>SQL</code><code>Spark</code></div>
                <div className="pv-section-data">ML Models</div>
                <div className="pv-text-sm">TensorFlow, PyTorch, Scikit</div>
            </div>
        );
    }
    if (templateId === 'technical-devops') {
        return (
            <div className="preview-content pv-devops">
                <div className="pv-name-mono">JOHN DOE</div>
                <div className="pv-title-left">DevOps Engineer</div>
                <div className="pv-section-devops">CI/CD Pipeline</div>
                <div className="pv-pipeline">
                    <span>Build</span><span>→</span><span>Test</span><span>→</span><span>Deploy</span>
                </div>
                <div className="pv-section-devops">Cloud</div>
                <div className="pv-chips"><span>AWS</span><span>GCP</span><span>Azure</span></div>
            </div>
        );
    }

    // Default fallback
    return (
        <div className="preview-content">
            <div className="pv-name-center">JOHN DOE</div>
            <div className="pv-contact">john@email.com</div>
            <div className="pv-line w-100"></div>
        </div>
    );
}

export default function TemplateGallery() {
    const navigate = useNavigate();
    const [activeCategory, setActiveCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTemplate, setSelectedTemplate] = useState(null);

    const filteredTemplates = getTemplatesByCategory(activeCategory).filter(template =>
        template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        template.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleTemplateSelect = (template) => {
        setSelectedTemplate(template.id);
    };

    const handleContinue = () => {
        if (selectedTemplate) {
            navigate(`/editor/${selectedTemplate}`);
        }
    };

    return (
        <div className="gallery-page">
            <NavBar />

            <main className="gallery-main">
                {/* Hero Section */}
                <section className="gallery-hero">
                    <div className="hero-badge">
                        <Sparkles size={14} />
                        <span>30+ Professional Templates</span>
                    </div>
                    <h1 className="hero-title">
                        Choose Your <span className="accent">Perfect</span> Template
                    </h1>
                    <p className="hero-subtitle">
                        Select a professionally designed template to get started.
                        All templates are ATS-friendly and fully customizable.
                    </p>
                </section>

                {/* Filter Bar */}
                <section className="filter-section">
                    <div className="search-wrapper">
                        <Search size={18} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search templates..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="search-input"
                        />
                    </div>

                    <div className="category-tabs">
                        {TEMPLATE_CATEGORIES.map((cat) => {
                            const Icon = CATEGORY_ICONS[cat.icon];
                            return (
                                <button
                                    key={cat.id}
                                    className={`category-tab ${activeCategory === cat.id ? 'active' : ''}`}
                                    onClick={() => setActiveCategory(cat.id)}
                                >
                                    {Icon && <Icon size={16} />}
                                    <span>{cat.name}</span>
                                </button>
                            );
                        })}
                    </div>
                </section>

                {/* Templates Grid */}
                <section className="templates-section">
                    <div className="templates-grid">
                        {filteredTemplates.map((template) => (
                            <div
                                key={template.id}
                                className={`template-card ${selectedTemplate === template.id ? 'selected' : ''}`}
                                data-category={template.category.toLowerCase()}
                                onClick={() => handleTemplateSelect(template)}
                            >
                                <div className="template-preview">
                                    {/* Real template preview - actual template scaled down */}
                                    <RealTemplatePreview templateId={template.id} />
                                    {selectedTemplate === template.id && (
                                        <div className="selected-badge">
                                            <Check size={20} />
                                        </div>
                                    )}
                                </div>
                                <div className="template-info">
                                    <h3 className="template-name">{template.name}</h3>
                                    <p className="template-description">{template.description}</p>
                                    <span className="template-category">{template.category}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filteredTemplates.length === 0 && (
                        <div className="no-results">
                            <p>No templates found matching your search.</p>
                        </div>
                    )}
                </section>

                {/* Continue Button */}
                {selectedTemplate && (
                    <div className="continue-bar">
                        <div className="continue-content">
                            <div className="continue-info">
                                <Check size={18} className="check-icon" />
                                <span>
                                    Selected: <strong>{TEMPLATES.find(t => t.id === selectedTemplate)?.name}</strong>
                                </span>
                            </div>
                            <button className="continue-button" onClick={handleContinue}>
                                Continue to Editor
                                <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>
                )}
            </main>

            <Footer />
        </div >
    );
}
