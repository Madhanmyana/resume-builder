// Export utilities - PDF and DOCX generation
import {
    Document,
    Paragraph,
    TextRun,
    HeadingLevel,
    AlignmentType,
    Packer,
    BorderStyle
} from 'docx';

// Helper to get safe filename
const getSafeFilename = (name, ext) => {
    const safeName = (name || 'resume').trim().replace(/[^a-z0-9]/gi, '_').toLowerCase();
    return `${safeName}_resume.${ext}`;
};

// Generate PDF using browser print
export async function generatePDF(resumeData, templateId) {
    const originalTitle = document.title;
    const filename = resumeData.fullName
        ? `${resumeData.fullName.trim().replace(/[^a-z0-9\s]/gi, '').replace(/\s+/g, '_')}_Resume`
        : 'Resume';

    document.title = filename;

    // Ensure title is fully updated before print (some browsers need more time)
    await new Promise(resolve => setTimeout(resolve, 500));

    window.print();

    // Restore title after a longer delay to ensure print dialog has opened
    setTimeout(() => {
        document.title = originalTitle;
    }, 2000);
}

// Generate DOCX document
export async function generateDOCX(resumeData) {
    const { fullName, email, phone, location, summary, skills, education, experience, projects, certificates, socialLinks, customSections } = resumeData;

    const children = [];

    // Header - Name
    children.push(
        new Paragraph({
            children: [
                new TextRun({
                    text: fullName || 'Your Name',
                    bold: true,
                    size: 48, // 24pt
                    font: 'Arial',
                }),
            ],
            alignment: AlignmentType.CENTER,
            spacing: { after: 100 },
        })
    );

    // Contact info
    const contactParts = [email, phone, location].filter(Boolean).join(' | ');
    if (contactParts) {
        children.push(
            new Paragraph({
                children: [
                    new TextRun({
                        text: contactParts,
                        size: 20, // 10pt
                        font: 'Arial',
                    }),
                ],
                alignment: AlignmentType.CENTER,
                spacing: { after: 100 },
            })
        );
    }

    // Social links
    if (socialLinks.length > 0) {
        children.push(
            new Paragraph({
                children: socialLinks.map((link, i) =>
                    new TextRun({
                        text: (i > 0 ? ' | ' : '') + link.label,
                        size: 18,
                        font: 'Arial',
                    })
                ),
                alignment: AlignmentType.CENTER,
                spacing: { after: 300 },
            })
        );
    }

    // Summary
    if (summary) {
        children.push(createSectionHeader('Professional Summary'));
        children.push(
            new Paragraph({
                children: [new TextRun({ text: summary, size: 22, font: 'Arial' })],
                spacing: { after: 200 },
            })
        );
    }

    // Education
    if (education.length > 0) {
        children.push(createSectionHeader('Education'));
        education.forEach(edu => {
            children.push(
                new Paragraph({
                    children: [
                        new TextRun({ text: edu.school || '', bold: true, size: 22, font: 'Arial' }),
                        new TextRun({ text: `  ${edu.year || ''}`, size: 22, font: 'Arial' }),
                    ],
                    spacing: { after: 50 },
                })
            );
            children.push(
                new Paragraph({
                    children: [
                        new TextRun({ text: edu.degree || '', italics: true, size: 20, font: 'Arial' }),
                        new TextRun({ text: edu.grade ? ` | GPA: ${edu.grade}` : '', size: 20, font: 'Arial' }),
                    ],
                    spacing: { after: 150 },
                })
            );
        });
    }

    // Skills
    if (skills) {
        children.push(createSectionHeader('Technical Skills'));
        children.push(
            new Paragraph({
                children: [new TextRun({ text: skills, size: 22, font: 'Arial' })],
                spacing: { after: 200 },
            })
        );
    }

    // Experience
    if (experience.length > 0) {
        children.push(createSectionHeader('Experience'));
        experience.forEach(exp => {
            children.push(
                new Paragraph({
                    children: [
                        new TextRun({ text: exp.role || '', bold: true, size: 22, font: 'Arial' }),
                        new TextRun({ text: `  ${exp.duration || ''}`, size: 20, font: 'Arial' }),
                    ],
                    spacing: { after: 50 },
                })
            );
            children.push(
                new Paragraph({
                    children: [new TextRun({ text: exp.company || '', italics: true, size: 20, font: 'Arial' })],
                    spacing: { after: 50 },
                })
            );
            if (exp.description) {
                children.push(
                    new Paragraph({
                        children: [new TextRun({ text: exp.description, size: 20, font: 'Arial' })],
                        spacing: { after: 150 },
                    })
                );
            }
        });
    }

    // Projects
    if (projects.length > 0) {
        children.push(createSectionHeader('Projects'));
        projects.forEach(proj => {
            children.push(
                new Paragraph({
                    children: [
                        new TextRun({ text: proj.title || '', bold: true, size: 22, font: 'Arial' }),
                        new TextRun({ text: proj.tech ? `  (${proj.tech})` : '', size: 20, font: 'Arial' }),
                    ],
                    spacing: { after: 50 },
                })
            );
            if (proj.description) {
                children.push(
                    new Paragraph({
                        children: [new TextRun({ text: proj.description, size: 20, font: 'Arial' })],
                        spacing: { after: 150 },
                    })
                );
            }
        });
    }

    // Certifications
    if (certificates.length > 0) {
        children.push(createSectionHeader('Certifications'));
        certificates.forEach(cert => {
            children.push(
                new Paragraph({
                    children: [
                        new TextRun({ text: cert.name || '', bold: true, size: 22, font: 'Arial' }),
                        new TextRun({ text: ` - ${cert.issuer || ''}`, size: 20, font: 'Arial' }),
                    ],
                    spacing: { after: 100 },
                })
            );
        });
    }

    // Custom Sections
    customSections.forEach(sec => {
        children.push(createSectionHeader(sec.title || 'Additional'));
        children.push(
            new Paragraph({
                children: [new TextRun({ text: sec.description || '', size: 22, font: 'Arial' })],
                spacing: { after: 200 },
            })
        );
    });

    // Create document
    const doc = new Document({
        sections: [{
            properties: {
                page: {
                    margin: {
                        top: 720, // 0.5 inch
                        right: 720,
                        bottom: 720,
                        left: 720,
                    },
                },
            },
            children,
        }],
    });

    // Generate and save with proper filename
    const blob = await Packer.toBlob(doc);
    const filename = fullName
        ? `${fullName.trim().replace(/[^a-z0-9\s]/gi, '').replace(/\s+/g, '_')}_Resume.docx`
        : 'Resume.docx';

    // Create a blob with proper MIME type
    const docxBlob = new Blob([blob], {
        type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    });

    saveAs(docxBlob, filename);
}

// Helper function to save file using native anchor tag (more reliable for filenames)
function saveAs(blob, filename) {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
}

// Helper to create section headers
function createSectionHeader(text) {
    return new Paragraph({
        children: [
            new TextRun({
                text: text.toUpperCase(),
                bold: true,
                size: 24, // 12pt
                font: 'Arial',
            }),
        ],
        border: {
            bottom: {
                color: '000000',
                space: 1,
                style: BorderStyle.SINGLE,
                size: 6,
            },
        },
        spacing: { before: 300, after: 150 },
    });
}
