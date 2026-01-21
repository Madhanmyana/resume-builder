// Template Renderer - Renders the appropriate template based on ID
import { Linkedin, Github, Globe, Link as LinkIcon, Instagram, Twitter } from 'lucide-react';
import './templates.css';

// Get icon for social link
const getSocialIcon = (label) => {
    if (!label) return LinkIcon;
    const lower = label.toLowerCase();
    if (lower.includes('linkedin')) return Linkedin;
    if (lower.includes('github')) return Github;
    if (lower.includes('instagram')) return Instagram;
    if (lower.includes('twitter') || lower.includes('x')) return Twitter;
    if (lower.includes('portfolio') || lower.includes('website')) return Globe;
    return LinkIcon;
};

// Render icon if enabled
const renderIcon = (link) => {
    if (!link.showIcon) return null;
    const Icon = getSocialIcon(link.label);
    return <Icon size={12} style={{ marginRight: '4px', display: 'inline' }} />;
};

// Render description with proper bullet point formatting
const renderDescription = (text) => {
    if (!text) return null;

    // Split by newlines or bullet points
    const lines = text.split(/\n|(?=•)/g).filter(line => line.trim());

    if (lines.length <= 1) {
        return <p className="entry-desc">{text}</p>;
    }

    return (
        <ul className="bullet-list">
            {lines.map((line, i) => (
                <li key={i}>{line.replace(/^[•\-]\s*/, '').trim()}</li>
            ))}
        </ul>
    );
};

// Main renderer function
export function renderTemplate(templateId, data) {
    const category = templateId.split('-')[0];
    const variant = templateId.split('-')[1];

    switch (category) {
        case 'professional':
            return renderProfessional(variant, data);
        case 'modern':
            return renderModern(variant, data);
        case 'creative':
            return renderCreative(variant, data);
        case 'minimal':
            return renderMinimal(variant, data);
        case 'executive':
            return renderExecutive(variant, data);
        case 'technical':
            return renderTechnical(variant, data);
        default:
            return renderModern('contemporary', data);
    }
}

// ========== PROFESSIONAL TEMPLATES ==========
function renderProfessional(variant, data) {
    const { fullName, email, phone, location, summary, skills, education, experience, projects, certificates, socialLinks, codingProfiles, customSections } = data;

    // Classic - Traditional serif font, clean lines
    if (variant === 'classic') {
        return (
            <div className="template professional-classic">
                <header className="header-classic">
                    <h1>{fullName || 'Your Name'}</h1>
                    <div className="contact-line">
                        {[email, phone, location].filter(Boolean).join(' • ')}
                    </div>
                    <div className="links-line">
                        {socialLinks.map((link, i) => (
                            <a key={i} href={link.link}>{renderIcon(link)}{link.label}</a>
                        ))}
                    </div>
                </header>

                {summary && (
                    <section className="section">
                        <h2 className="section-title-classic">Professional Summary</h2>
                        <p>{summary}</p>
                    </section>
                )}

                {education.length > 0 && (
                    <section className="section">
                        <h2 className="section-title-classic">Education</h2>
                        {education.map((edu, i) => (
                            <div key={i} className="entry">
                                <div className="entry-header">
                                    <strong>{edu.school}</strong>
                                    <span>{edu.year}</span>
                                </div>
                                <div className="entry-sub">
                                    <em>{edu.degree}</em>
                                    {edu.grade && <span>GPA: {edu.grade}</span>}
                                </div>
                            </div>
                        ))}
                    </section>
                )}

                {skills && (
                    <section className="section">
                        <h2 className="section-title-classic">Technical Skills</h2>
                        <p className="skills-text">
                            {skills.split(',').map((skill, i, arr) => (
                                <span key={i} className="skill-nowrap">
                                    {skill.trim()}{i < arr.length - 1 ? ', ' : ''}
                                </span>
                            ))}
                        </p>
                    </section>
                )}

                {experience.length > 0 && (
                    <section className="section">
                        <h2 className="section-title-classic">Experience</h2>
                        {experience.map((exp, i) => (
                            <div key={i} className="entry">
                                <div className="entry-header">
                                    <strong>{exp.role}</strong>
                                    <span>{exp.duration}</span>
                                </div>
                                <div className="entry-company"><em>{exp.company}</em></div>
                                {renderDescription(exp.description)}
                            </div>
                        ))}
                    </section>
                )}

                {projects.length > 0 && (
                    <section className="section">
                        <h2 className="section-title-classic">Projects</h2>
                        {projects.map((proj, i) => (
                            <div key={i} className="entry">
                                <div className="entry-header">
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <strong>{proj.title}</strong>
                                        {proj.link && (
                                            <a href={proj.link} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.85rem', color: '#666', textDecoration: 'none' }}>
                                                <LinkIcon size={12} /> Link
                                            </a>
                                        )}
                                    </div>
                                    <span className="tech-badge">{proj.tech}</span>
                                </div>
                                <p className="entry-desc">{proj.description}</p>
                            </div>
                        ))}
                    </section>
                )}

                {certificates.length > 0 && (
                    <section className="section">
                        <h2 className="section-title-classic">Certifications</h2>
                        {certificates.map((cert, i) => (
                            <div key={i} className="cert-line">
                                <strong>{cert.name}</strong> - {cert.issuer}
                                {cert.link && (
                                    <span className="cert-link">
                                        {' '}| <a href={cert.link} target="_blank" rel="noopener noreferrer">View Certificate ↗</a>
                                    </span>
                                )}
                            </div>
                        ))}
                    </section>
                )}

                {customSections.length > 0 && (
                    <section className="section">
                        <h2 className="section-title-classic">Additional</h2>
                        {customSections.map((sec, i) => (
                            <div key={i} className="entry">
                                <h3>{sec.title}</h3>
                                <p>{sec.description}</p>
                            </div>
                        ))}
                    </section>
                )}
            </div>
        );
    }

    // Corporate - Two-column subtle design
    if (variant === 'corporate') {
        return (
            <div className="template professional-corporate">
                <header className="header-corporate">
                    <h1>{fullName || 'Your Name'}</h1>
                    <p className="tagline">{summary?.split('.')[0] || 'Professional Title'}</p>
                    <div className="contact-row">
                        {email && <span>📧 {email}</span>}
                        {phone && <span>📱 {phone}</span>}
                        {location && <span>📍 {location}</span>}
                    </div>
                </header>

                <div className="content-corporate">
                    <aside className="sidebar">
                        {skills && (
                            <section>
                                <h3>Skills</h3>
                                <div className="skill-list">
                                    {skills.split(',').map((s, i) => (
                                        <span key={i} className="skill-item">{s.trim()}</span>
                                    ))}
                                </div>
                            </section>
                        )}

                        {socialLinks.length > 0 && (
                            <section>
                                <h3>Links</h3>
                                {socialLinks.map((link, i) => (
                                    <a key={i} href={link.link} className="sidebar-link">
                                        {renderIcon(link)}{link.label}
                                    </a>
                                ))}
                            </section>
                        )}

                        {certificates.length > 0 && (
                            <section>
                                <h3>Certifications</h3>
                                {certificates.map((cert, i) => (
                                    <div key={i} className="cert-item">
                                        <strong>{cert.name}</strong>
                                        <span>{cert.issuer}</span>
                                        {cert.link && (
                                            <a href={cert.link} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.85em', color: 'var(--primary)', marginLeft: '5px' }}>
                                                View Certificate
                                            </a>
                                        )}
                                    </div>
                                ))}
                            </section>
                        )}
                    </aside>

                    <main className="main-content">
                        {education.length > 0 && (
                            <section>
                                <h3>Education</h3>
                                {education.map((edu, i) => (
                                    <div key={i} className="entry">
                                        <div className="entry-header">
                                            <strong>{edu.school}</strong>
                                            <span>{edu.year}</span>
                                        </div>
                                        <p>{edu.degree} {edu.grade && `| GPA: ${edu.grade}`}</p>
                                    </div>
                                ))}
                            </section>
                        )}

                        {experience.length > 0 && (
                            <section>
                                <h3>Experience</h3>
                                {experience.map((exp, i) => (
                                    <div key={i} className="entry">
                                        <div className="entry-header">
                                            <strong>{exp.role}</strong>
                                            <span>{exp.duration}</span>
                                        </div>
                                        <p className="company">{exp.company}</p>
                                        <p>{exp.description}</p>
                                    </div>
                                ))}
                            </section>
                        )}

                        {projects.length > 0 && (
                            <section>
                                <h3>Projects</h3>
                                {projects.map((proj, i) => (
                                    <div key={i} className="entry">
                                        <div className="entry-header">
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <strong>{proj.title}</strong>
                                                {proj.link && (
                                                    <a href={proj.link} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.85em', color: 'var(--primary)', marginLeft: '4px' }}>
                                                        <LinkIcon size={12} style={{ display: 'inline', marginRight: '2px' }} />
                                                    </a>
                                                )}
                                            </div>
                                            <span>{proj.tech}</span>
                                        </div>
                                        <p>{proj.description}</p>
                                    </div>
                                ))}
                            </section>
                        )}
                    </main>
                </div>
            </div>
        );
    }

    // Default professional template (executive, traditional, formal)
    return (
        <div className="template professional-default">
            <header className="header-default">
                <h1>{fullName || 'Your Name'}</h1>
                <div className="contact">
                    {[email, phone, location].filter(Boolean).join(' | ')}
                </div>
                <div className="links">
                    {socialLinks.map((link, i) => (
                        <a key={i} href={link.link}>{renderIcon(link)}{link.label}</a>
                    ))}
                </div>
            </header>

            {summary && <section className="section"><h2>Summary</h2><p>{summary}</p></section>}

            {education.length > 0 && (
                <section className="section">
                    <h2>Education</h2>
                    {education.map((edu, i) => (
                        <div key={i} className="entry">
                            <div className="entry-header"><strong>{edu.school}</strong><span>{edu.year}</span></div>
                            <p>{edu.degree} {edu.grade && `(${edu.grade})`}</p>
                        </div>
                    ))}
                </section>
            )}

            {skills && <section className="section"><h2>Skills</h2><p>{skills}</p></section>}

            {experience.length > 0 && (
                <section className="section">
                    <h2>Experience</h2>
                    {experience.map((exp, i) => (
                        <div key={i} className="entry">
                            <div className="entry-header"><strong>{exp.role}</strong><span>{exp.duration}</span></div>
                            <p className="company">{exp.company}</p>
                            <p>{exp.description}</p>
                        </div>
                    ))}
                </section>
            )}

            {projects.length > 0 && (
                <section className="section">
                    <h2>Projects</h2>
                    {projects.map((proj, i) => (
                        <div key={i} className="entry">
                            <div className="entry-header">
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <strong>{proj.title}</strong>
                                    {proj.link && (
                                        <a href={proj.link} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.85rem', color: '#666', textDecoration: 'none' }}>
                                            <LinkIcon size={12} /> Link
                                        </a>
                                    )}
                                </div>
                                <span>{proj.tech}</span>
                            </div>
                            <p>{proj.description}</p>
                        </div>
                    ))}
                </section>
            )}

            {certificates.length > 0 && (
                <section className="section">
                    <h2>Certifications</h2>
                    {certificates.map((cert, i) => (
                        <p key={i}><strong>{cert.name}</strong> - {cert.issuer}</p>
                    ))}
                </section>
            )}

            {customSections.length > 0 && customSections.map((sec, i) => (
                <section key={i} className="section">
                    <h2>{sec.title}</h2>
                    <p>{sec.description}</p>
                </section>
            ))}
        </div>
    );
}

// ========== MODERN TEMPLATES ==========
function renderModern(variant, data) {
    const { fullName, email, phone, location, summary, skills, education, experience, projects, certificates, socialLinks, customSections } = data;

    // Use variant-specific class for different styling
    const templateClass = `template modern-${variant || 'contemporary'}`;

    return (
        <div className={templateClass}>
            <header className="header-modern">
                <h1>{fullName || 'Your Name'}</h1>
                <div className="contact-modern">
                    {[email, phone, location].filter(Boolean).join(' • ')}
                </div>
                <div className="links-modern">
                    {socialLinks.map((link, i) => (
                        <a key={i} href={link.link} className="link-chip">
                            {renderIcon(link)}{link.label}
                        </a>
                    ))}
                </div>
            </header>

            {summary && (
                <section className="section-modern">
                    <h2><span className="bar"></span>About Me</h2>
                    <p>{summary}</p>
                </section>
            )}

            {education.length > 0 && (
                <section className="section-modern">
                    <h2><span className="bar"></span>Education</h2>
                    {education.map((edu, i) => (
                        <div key={i} className="entry-modern">
                            <strong>{edu.school}</strong>
                            <div className="entry-meta">{edu.degree} | {edu.year} {edu.grade && `| GPA: ${edu.grade}`}</div>
                        </div>
                    ))}
                </section>
            )}

            {skills && (
                <section className="section-modern">
                    <h2><span className="bar"></span>Skills</h2>
                    <div className="skills-chips">
                        {skills.split(',').map((skill, i) => (
                            <span key={i} className="skill-chip">{skill.trim()}</span>
                        ))}
                    </div>
                </section>
            )}

            {experience.length > 0 && (
                <section className="section-modern">
                    <h2><span className="bar"></span>Experience</h2>
                    {experience.map((exp, i) => (
                        <div key={i} className="entry-modern">
                            <div className="entry-header-modern">
                                <strong>{exp.role}</strong>
                                <span>{exp.duration}</span>
                            </div>
                            <div className="company-modern">{exp.company}</div>
                            <p>{exp.description}</p>
                        </div>
                    ))}
                </section>
            )}

            {projects.length > 0 && (
                <section className="section-modern">
                    <h2><span className="bar"></span>Projects</h2>
                    {projects.map((proj, i) => (
                        <div key={i} className="entry-modern">
                            <div className="entry-header-modern">
                                <strong>{proj.title}</strong>
                                {proj.link && <a href={proj.link} className="view-link">VIEW</a>}
                            </div>
                            <div className="tech-modern">{proj.tech}</div>
                            <p>{proj.description}</p>
                        </div>
                    ))}
                </section>
            )}

            {certificates.length > 0 && (
                <section className="section-modern">
                    <h2><span className="bar"></span>Certifications</h2>
                    {certificates.map((cert, i) => (
                        <div key={i} className="cert-modern">
                            <strong>{cert.name}</strong>
                            <span>{cert.issuer}</span>
                        </div>
                    ))}
                </section>
            )}

            {customSections.length > 0 && customSections.map((sec, i) => (
                <section key={i} className="section-modern">
                    <h2><span className="bar"></span>{sec.title}</h2>
                    <p>{sec.description}</p>
                </section>
            ))}
        </div>
    );
}

// ========== CREATIVE TEMPLATES ==========
function renderCreative(variant, data) {
    const { fullName, email, phone, location, summary, skills, education, experience, projects, certificates, socialLinks, customSections } = data;

    const templateClass = `template creative-${variant || 'artistic'}`;

    return (
        <div className={templateClass}>
            <header className="header-creative">
                <div className="name-creative">
                    <h1>{fullName || 'Your Name'}</h1>
                    <p className="title-creative">{summary?.split('.')[0] || 'Creative Professional'}</p>
                </div>
                <div className="contact-creative">
                    {email && <div>✉️ {email}</div>}
                    {phone && <div>📞 {phone}</div>}
                    {location && <div>📍 {location}</div>}
                </div>
            </header>

            <div className="content-creative">
                {summary && (
                    <section className="section-creative">
                        <h2 className="section-title-creative">About</h2>
                        <p>{summary}</p>
                    </section>
                )}

                {skills && (
                    <section className="section-creative">
                        <h2 className="section-title-creative">Expertise</h2>
                        <div className="skills-creative">
                            {skills.split(',').map((skill, i) => (
                                <span key={i} className="skill-creative">{skill.trim()}</span>
                            ))}
                        </div>
                    </section>
                )}

                {experience.length > 0 && (
                    <section className="section-creative">
                        <h2 className="section-title-creative">Experience</h2>
                        {experience.map((exp, i) => (
                            <div key={i} className="entry-creative">
                                <div className="timeline-dot"></div>
                                <div className="entry-content">
                                    <h3>{exp.role}</h3>
                                    <div className="meta">{exp.company} • {exp.duration}</div>
                                    <p>{exp.description}</p>
                                </div>
                            </div>
                        ))}
                    </section>
                )}

                {education.length > 0 && (
                    <section className="section-creative">
                        <h2 className="section-title-creative">Education</h2>
                        {education.map((edu, i) => (
                            <div key={i} className="entry-creative">
                                <div className="timeline-dot"></div>
                                <div className="entry-content">
                                    <h3>{edu.school}</h3>
                                    <div className="meta">{edu.degree} • {edu.year}</div>
                                </div>
                            </div>
                        ))}
                    </section>
                )}

                {projects.length > 0 && (
                    <section className="section-creative">
                        <h2 className="section-title-creative">Projects</h2>
                        <div className="projects-grid">
                            {projects.map((proj, i) => (
                                <div key={i} className="project-card">
                                    <h3>{proj.title}</h3>
                                    <span className="tech">{proj.tech}</span>
                                    <p>{proj.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                <div className="footer-creative">
                    {socialLinks.map((link, i) => (
                        <a key={i} href={link.link}>{renderIcon(link)}{link.label}</a>
                    ))}
                </div>
            </div>
        </div>
    );
}

// ========== MINIMAL TEMPLATES ==========
function renderMinimal(variant, data) {
    const { fullName, email, phone, location, summary, skills, education, experience, projects, certificates, socialLinks, customSections } = data;

    const templateClass = `template minimal-${variant || 'clean'}`;

    return (
        <div className={templateClass}>
            <header className="header-minimal">
                <h1>{fullName || 'Your Name'}</h1>
                <div className="contact-minimal">
                    {[email, phone, location].filter(Boolean).join(' • ')}
                </div>
                <div className="links-minimal">
                    {socialLinks.map((link, i) => (
                        <a key={i} href={link.link}>{link.label}</a>
                    ))}
                </div>
            </header>

            {summary && (
                <section className="section-minimal">
                    <h2>Summary</h2>
                    <p>{summary}</p>
                </section>
            )}

            {education.length > 0 && (
                <section className="section-minimal">
                    <h2>Education</h2>
                    {education.map((edu, i) => (
                        <div key={i} className="entry-minimal">
                            <div className="entry-row">
                                <span>{edu.school}</span>
                                <span>{edu.year}</span>
                            </div>
                            <div className="entry-sub-minimal">{edu.degree} {edu.grade && `• ${edu.grade}`}</div>
                        </div>
                    ))}
                </section>
            )}

            {skills && (
                <section className="section-minimal">
                    <h2>Skills</h2>
                    <p className="skills-minimal">{skills}</p>
                </section>
            )}

            {experience.length > 0 && (
                <section className="section-minimal">
                    <h2>Experience</h2>
                    {experience.map((exp, i) => (
                        <div key={i} className="entry-minimal">
                            <div className="entry-row">
                                <strong>{exp.role}</strong>
                                <span>{exp.duration}</span>
                            </div>
                            <div className="entry-sub-minimal">{exp.company}</div>
                            <p>{exp.description}</p>
                        </div>
                    ))}
                </section>
            )}

            {projects.length > 0 && (
                <section className="section-minimal">
                    <h2>Projects</h2>
                    {projects.map((proj, i) => (
                        <div key={i} className="entry-minimal">
                            <div className="entry-row">
                                <strong>{proj.title}</strong>
                                <span>{proj.tech}</span>
                            </div>
                            <p>{proj.description}</p>
                        </div>
                    ))}
                </section>
            )}

            {certificates.length > 0 && (
                <section className="section-minimal">
                    <h2>Certifications</h2>
                    {certificates.map((cert, i) => (
                        <div key={i} className="entry-minimal">
                            {cert.name} — <em>{cert.issuer}</em>
                        </div>
                    ))}
                </section>
            )}

            {customSections.length > 0 && customSections.map((sec, i) => (
                <section key={i} className="section-minimal">
                    <h2>{sec.title}</h2>
                    <p>{sec.description}</p>
                </section>
            ))}
        </div>
    );
}

// ========== EXECUTIVE TEMPLATES ==========
function renderExecutive(variant, data) {
    const { fullName, email, phone, location, summary, skills, education, experience, projects, certificates, socialLinks, customSections } = data;

    const templateClass = `template executive-${variant || 'leadership'}`;

    return (
        <div className={templateClass}>
            <header className="header-executive">
                <h1>{fullName || 'Your Name'}</h1>
                <div className="contact-executive">
                    {email && <span>{email}</span>}
                    {phone && <span>{phone}</span>}
                    {location && <span>{location}</span>}
                    {socialLinks.map((link, i) => (
                        <a key={i} href={link.link}>{renderIcon(link)}{link.label}</a>
                    ))}
                </div>
            </header>

            <main className="content-executive">
                {summary && (
                    <section className="section-executive">
                        <h2>Executive Summary</h2>
                        <p className="summary-executive">{summary}</p>
                    </section>
                )}

                {education.length > 0 && (
                    <section className="section-executive">
                        <h2>Education</h2>
                        {education.map((edu, i) => (
                            <div key={i} className="entry-executive">
                                <div className="entry-header-exec"><strong>{edu.school}</strong><span>{edu.year}</span></div>
                                <p>{edu.degree} {edu.grade && `• GPA: ${edu.grade}`}</p>
                            </div>
                        ))}
                    </section>
                )}

                {skills && (
                    <section className="section-executive">
                        <h2>Core Competencies</h2>
                        <p>{skills}</p>
                    </section>
                )}

                {experience.length > 0 && (
                    <section className="section-executive">
                        <h2>Professional Experience</h2>
                        {experience.map((exp, i) => (
                            <div key={i} className="entry-executive">
                                <div className="entry-header-exec"><strong>{exp.role}</strong><span>{exp.duration}</span></div>
                                <div className="company-exec">{exp.company}</div>
                                <p>{exp.description}</p>
                            </div>
                        ))}
                    </section>
                )}

                {projects.length > 0 && (
                    <section className="section-executive">
                        <h2>Key Projects</h2>
                        {projects.map((proj, i) => (
                            <div key={i} className="entry-executive">
                                <div className="entry-header-exec"><strong>{proj.title}</strong><span>{proj.tech}</span></div>
                                <p>{proj.description}</p>
                            </div>
                        ))}
                    </section>
                )}

                {certificates.length > 0 && (
                    <section className="section-executive">
                        <h2>Certifications & Credentials</h2>
                        <div className="certs-grid">
                            {certificates.map((cert, i) => (
                                <div key={i} className="cert-exec">
                                    <strong>{cert.name}</strong>
                                    <span>{cert.issuer}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {customSections.length > 0 && customSections.map((sec, i) => (
                    <section key={i} className="section-executive">
                        <h2>{sec.title}</h2>
                        <p>{sec.description}</p>
                    </section>
                ))}
            </main>
        </div>
    );
}

// ========== TECHNICAL TEMPLATES ==========
function renderTechnical(variant, data) {
    const { fullName, email, phone, location, summary, skills, education, experience, projects, certificates, socialLinks, codingProfiles, customSections } = data;

    const templateClass = `template technical-${variant || 'developer'}`;

    return (
        <div className={templateClass}>
            <header className="header-technical">
                <h1>{fullName || 'Your Name'}</h1>
                <div className="contact-technical">
                    {[email, phone, location].filter(Boolean).join(' | ')}
                </div>
                <div className="links-technical">
                    {socialLinks.map((link, i) => (
                        <a key={i} href={link.link} className="tech-link">{renderIcon(link)}{link.label}</a>
                    ))}
                    {codingProfiles?.map((cp, i) => (
                        <a key={i} href={cp.link} className="tech-link">{cp.platform}</a>
                    ))}
                </div>
            </header>

            {summary && (
                <section className="section-technical">
                    <h2>Profile</h2>
                    <p>{summary}</p>
                </section>
            )}

            {skills && (
                <section className="section-technical">
                    <h2>Technical Skills</h2>
                    <div className="skills-technical">
                        {skills.split(',').map((skill, i) => (
                            <code key={i} className="skill-code">{skill.trim()}</code>
                        ))}
                    </div>
                </section>
            )}

            {experience.length > 0 && (
                <section className="section-technical">
                    <h2>Experience</h2>
                    {experience.map((exp, i) => (
                        <div key={i} className="entry-technical">
                            <div className="entry-header-tech">
                                <strong>{exp.role}</strong>
                                <span className="duration">{exp.duration}</span>
                            </div>
                            <div className="company-tech">{exp.company}</div>
                            <p className="desc">{exp.description}</p>
                        </div>
                    ))}
                </section>
            )}

            {projects.length > 0 && (
                <section className="section-technical">
                    <h2>Projects</h2>
                    {projects.map((proj, i) => (
                        <div key={i} className="project-technical">
                            <div className="project-header">
                                <strong>{proj.title}</strong>
                                {proj.link && <a href={proj.link} className="project-link">🔗 View</a>}
                            </div>
                            <div className="project-tech">{proj.tech}</div>
                            <p>{proj.description}</p>
                        </div>
                    ))}
                </section>
            )}

            {education.length > 0 && (
                <section className="section-technical">
                    <h2>Education</h2>
                    {education.map((edu, i) => (
                        <div key={i} className="entry-technical">
                            <div className="entry-header-tech"><strong>{edu.school}</strong><span>{edu.year}</span></div>
                            <p>{edu.degree} {edu.grade && `| GPA: ${edu.grade}`}</p>
                        </div>
                    ))}
                </section>
            )}

            {certificates.length > 0 && (
                <section className="section-technical">
                    <h2>Certifications</h2>
                    <div className="certs-technical">
                        {certificates.map((cert, i) => (
                            <div key={i} className="cert-tech">
                                <strong>{cert.name}</strong> - {cert.issuer}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {customSections.length > 0 && customSections.map((sec, i) => (
                <section key={i} className="section-technical">
                    <h2>{sec.title}</h2>
                    <p>{sec.description}</p>
                </section>
            ))}
        </div>
    );
}
