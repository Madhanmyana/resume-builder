// Template Registry - 30 Professional Resume Templates

export const TEMPLATE_CATEGORIES = [
    { id: 'all', name: 'All Templates', icon: 'Layers' },
    { id: 'professional', name: 'Professional', icon: 'Briefcase' },
    { id: 'modern', name: 'Modern', icon: 'Sparkles' },
    { id: 'creative', name: 'Creative', icon: 'Palette' },
    { id: 'minimal', name: 'Minimal', icon: 'Minus' },
    { id: 'executive', name: 'Executive', icon: 'Award' },
    { id: 'technical', name: 'Technical', icon: 'Code' },
];

export const TEMPLATES = [
    // Professional Templates (5)
    {
        id: 'professional-classic',
        name: 'Classic',
        category: 'professional',
        description: 'Traditional format with timeless appeal',
        color: '#1a1a2e',
    },
    {
        id: 'professional-corporate',
        name: 'Corporate',
        category: 'professional',
        description: 'Perfect for corporate environments',
        color: '#16213e',
    },
    {
        id: 'professional-executive',
        name: 'Executive Pro',
        category: 'professional',
        description: 'Senior-level professional format',
        color: '#0f3460',
    },
    {
        id: 'professional-traditional',
        name: 'Traditional',
        category: 'professional',
        description: 'Conservative and reliable layout',
        color: '#1a1a2e',
    },
    {
        id: 'professional-formal',
        name: 'Formal',
        category: 'professional',
        description: 'Elegant formal presentation',
        color: '#2c3e50',
    },

    // Modern Templates (5)
    {
        id: 'modern-contemporary',
        name: 'Contemporary',
        category: 'modern',
        description: 'Fresh and current design trends',
        color: '#6c5ce7',
    },
    {
        id: 'modern-sleek',
        name: 'Sleek',
        category: 'modern',
        description: 'Clean lines with modern flair',
        color: '#00cec9',
    },
    {
        id: 'modern-bold',
        name: 'Bold',
        category: 'modern',
        description: 'Make a strong first impression',
        color: '#fd79a8',
    },
    {
        id: 'modern-dynamic',
        name: 'Dynamic',
        category: 'modern',
        description: 'Energetic and forward-thinking',
        color: '#a29bfe',
    },
    {
        id: 'modern-fresh',
        name: 'Fresh',
        category: 'modern',
        description: 'Light and refreshing layout',
        color: '#55efc4',
    },

    // Creative Templates (5)
    {
        id: 'creative-artistic',
        name: 'Artistic',
        category: 'creative',
        description: 'Express your creative side',
        color: '#e17055',
    },
    {
        id: 'creative-designer',
        name: 'Designer',
        category: 'creative',
        description: 'Perfect for design professionals',
        color: '#fab1a0',
    },
    {
        id: 'creative-colorful',
        name: 'Colorful',
        category: 'creative',
        description: 'Vibrant and eye-catching',
        color: '#fdcb6e',
    },
    {
        id: 'creative-unique',
        name: 'Unique',
        category: 'creative',
        description: 'Stand out from the crowd',
        color: '#e84393',
    },
    {
        id: 'creative-portfolio',
        name: 'Portfolio',
        category: 'creative',
        description: 'Showcase your work beautifully',
        color: '#d63031',
    },

    // Minimal Templates (5)
    {
        id: 'minimal-clean',
        name: 'Clean',
        category: 'minimal',
        description: 'Pure and distraction-free',
        color: '#636e72',
    },
    {
        id: 'minimal-simple',
        name: 'Simple',
        category: 'minimal',
        description: 'Elegance in simplicity',
        color: '#b2bec3',
    },
    {
        id: 'minimal-elegant',
        name: 'Elegant',
        category: 'minimal',
        description: 'Refined minimalist design',
        color: '#2d3436',
    },
    {
        id: 'minimal-zen',
        name: 'Zen',
        category: 'minimal',
        description: 'Calm and focused layout',
        color: '#74b9ff',
    },
    {
        id: 'minimal-whitespace',
        name: 'Whitespace',
        category: 'minimal',
        description: 'Breathing room for content',
        color: '#dfe6e9',
    },

    // Executive Templates (5)
    {
        id: 'executive-leadership',
        name: 'Leadership',
        category: 'executive',
        description: 'For senior leaders and executives',
        color: '#2c3e50',
    },
    {
        id: 'executive-senior',
        name: 'Senior',
        category: 'executive',
        description: 'Experienced professional format',
        color: '#34495e',
    },
    {
        id: 'executive-director',
        name: 'Director',
        category: 'executive',
        description: 'Director-level presentation',
        color: '#1a252f',
    },
    {
        id: 'executive-manager',
        name: 'Manager',
        category: 'executive',
        description: 'Management-focused layout',
        color: '#2c3e50',
    },
    {
        id: 'executive-expert',
        name: 'Expert',
        category: 'executive',
        description: 'Showcase deep expertise',
        color: '#4a4a4a',
    },

    // Technical Templates (5)
    {
        id: 'technical-developer',
        name: 'Developer',
        category: 'technical',
        description: 'Perfect for software developers',
        color: '#0984e3',
    },
    {
        id: 'technical-engineer',
        name: 'Engineer',
        category: 'technical',
        description: 'Engineering-focused format',
        color: '#00b894',
    },
    {
        id: 'technical-itpro',
        name: 'IT Pro',
        category: 'technical',
        description: 'IT professionals layout',
        color: '#6c5ce7',
    },
    {
        id: 'technical-data',
        name: 'Data',
        category: 'technical',
        description: 'Data science & analytics',
        color: '#00cec9',
    },
    {
        id: 'technical-devops',
        name: 'DevOps',
        category: 'technical',
        description: 'DevOps & cloud specialists',
        color: '#fd79a8',
    },
];

export const getTemplateById = (id) => TEMPLATES.find(t => t.id === id);

export const getTemplatesByCategory = (category) => {
    if (category === 'all') return TEMPLATES;
    return TEMPLATES.filter(t => t.category === category);
};
