const express = require('express');
const cors = require('cors');
const path = require('path');
const Groq = require('groq-sdk');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Check API key
const apiKey = process.env.GROQ_API_KEY;
if (!apiKey) {
    console.error('❌ ERROR: GROQ_API_KEY not found in environment!');
    console.error('   Get your FREE key from: https://console.groq.com/keys');
    console.error('   Then add to .env file: GROQ_API_KEY=your_key_here');
    process.exit(1);
}
console.log('✅ Groq API Key loaded:', apiKey.substring(0, 10) + '...' + apiKey.substring(apiKey.length - 4));

// Initialize Groq
const groq = new Groq({ apiKey });

// System prompt for natural, human-like text
const SYSTEM_PROMPT = `You are a professional resume writer. Write naturally and professionally.
CRITICAL RULES:
- Never use AI phrases like "I'm happy to help", "Certainly!", "Here's", "I'd be glad to"
- Never start with greetings or acknowledgments
- Write directly and professionally
- Use active voice and strong action verbs
- Vary sentence structure and length
- Sound like an experienced human resume writer, not a chatbot
- Be concise and impactful`;

// Helper to generate content using Groq (Llama 3.1)
async function generate(prompt) {
    const response = await groq.chat.completions.create({
        model: 'llama-3.3-70b-versatile',
        messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 2000
    });
    return response.choices[0].message.content;
}

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'AI Resume Backend is running (Groq - FREE!)' });
});

// 1. Generate Summary (3 versions)
app.post('/api/ai/generate-summary', async (req, res) => {
    try {
        const { keywords, jobTitle, experience } = req.body;

        const prompt = `Generate exactly 3 different professional resume summaries for:
Job Title: ${jobTitle || 'Professional'}
Experience: ${experience || 'Not specified'}
Keywords/Skills: ${keywords || 'Not specified'}

Requirements:
- Each summary should be 2-3 sentences
- Use different tones: 1) Results-focused 2) Skills-focused 3) Career-growth focused
- Include specific skills and achievements where possible
- Make each distinctly different in structure and approach

Format your response as JSON array:
[
  {"id": 1, "style": "Results-focused", "text": "..."},
  {"id": 2, "style": "Skills-focused", "text": "..."},
  {"id": 3, "style": "Career-growth", "text": "..."}
]

Return ONLY the JSON array, no other text.`;

        const response = await generate(prompt);
        const cleaned = response.replace(/```json\n?|\n?```/g, '').trim();
        const summaries = JSON.parse(cleaned);

        res.json({ success: true, summaries });
    } catch (error) {
        console.error('Summary generation error:', error);
        res.status(500).json({ error: error.message });
    }
});

// 2. Generate Experience Bullets
app.post('/api/ai/generate-bullets', async (req, res) => {
    try {
        const { jobTitle, company, basicDescription } = req.body;

        const prompt = `Generate exactly 3 impactful resume bullet points for:
Role: ${jobTitle} at ${company || 'a company'}
Context: ${basicDescription || 'General responsibilities'}

Requirements:
- Start each bullet with a strong action verb (Led, Developed, Implemented, Achieved, etc.)
- Include quantifiable metrics where possible (%, $, numbers)
- Focus on achievements and impact, not just duties
- Keep each bullet to 1-2 lines

Format as JSON array of strings:
["bullet 1", "bullet 2", "bullet 3"]

Return ONLY the JSON array.`;

        const response = await generate(prompt);
        const cleaned = response.replace(/```json\n?|\n?```/g, '').trim();
        const bullets = JSON.parse(cleaned);

        res.json({ success: true, bullets });
    } catch (error) {
        console.error('Bullet generation error:', error);
        res.status(500).json({ error: error.message });
    }
});

// 2.5. Categorize Skills
app.post('/api/ai/categorize-skills', async (req, res) => {
    try {
        const { skills } = req.body;

        const prompt = `Categorize these skills into logical groups:
Skills: ${skills}

Create 3 different categorization formats:

1. "byType" - Group by type:
   - Programming Languages: (e.g., JavaScript, Python)
   - Frameworks/Libraries: (e.g., React, Node.js)
   - Developer Tools: (e.g., Git, VS Code)
   - Cloud/DevOps: (e.g., AWS, Docker)
   - Other: (anything else)

2. "byExpertise" - Group by likely expertise:
   - Expert: (commonly used together)
   - Intermediate: (related skills)
   - Familiar: (supporting skills)

3. "simple" - Just properly formatted with spaces after commas

Format as JSON:
{
  "byType": "Programming Languages: JavaScript, Python | Frameworks: React, Node.js | Tools: Git, VS Code",
  "byExpertise": "Expert: JavaScript, React, Node.js | Intermediate: Python, AWS | Familiar: Docker, Git",
  "simple": "JavaScript, Python, React, Node.js, Git, VS Code, AWS, Docker"
}

Return ONLY the JSON.`;

        const response = await generate(prompt);
        // Robust JSON extraction
        const jsonMatch = response.match(/\{[\s\S]*\}/);
        const jsonString = jsonMatch ? jsonMatch[0] : response;
        const categories = JSON.parse(jsonString);

        res.json({ success: true, categories });
    } catch (error) {
        console.error('Categorize skills error:', error);
        res.status(500).json({ error: error.message });
    }
});

// 3. Quantify Achievements
app.post('/api/ai/quantify', async (req, res) => {
    try {
        const { text, context } = req.body;

        const prompt = `Transform this vague resume statement into a quantified achievement:
Original: "${text}"
Context: ${context || 'Professional role'}

Requirements:
- Add realistic metrics (percentages, dollar amounts, time saved, team size, etc.)
- Keep the core meaning but make it more impactful
- If metrics can't be reasonably estimated, add scope/scale indicators

Return ONLY the improved statement as plain text, nothing else.`;

        const response = await generate(prompt);
        res.json({ success: true, improved: response.trim() });
    } catch (error) {
        console.error('Quantify error:', error);
        res.status(500).json({ error: error.message });
    }
});

// 4. Analyze Project (from GitHub URL or description)
app.post('/api/ai/analyze-project', async (req, res) => {
    try {
        const { projectUrl, projectName, basicInfo } = req.body;

        const prompt = `Generate a professional resume project description:
Project: ${projectName || 'Software Project'}
URL/Info: ${projectUrl || basicInfo || 'Not provided'}

Generate:
1. A concise, impactful project title
2. Tech stack (comma-separated)
3. 2-3 sentence description highlighting technical challenges and impact

Format as JSON:
{
  "title": "...",
  "techStack": "...",
  "description": "..."
}

Return ONLY the JSON.`;

        const response = await generate(prompt);
        const cleaned = response.replace(/```json\n?|\n?```/g, '').trim();
        const project = JSON.parse(cleaned);

        res.json({ success: true, project });
    } catch (error) {
        console.error('Project analysis error:', error);
        res.status(500).json({ error: error.message });
    }
});

// 5. Tailor Resume to Job
app.post('/api/ai/tailor-resume', async (req, res) => {
    try {
        const { resumeData, jobDescription } = req.body;

        const prompt = `Analyze this job description and suggest resume improvements:

JOB DESCRIPTION:
${jobDescription}

CURRENT RESUME DATA:
${JSON.stringify(resumeData, null, 2)}

Provide specific suggestions:
1. Keywords to add to skills
2. Summary adjustments
3. Experience bullet improvements
4. Missing qualifications to address

Format as JSON:
{
  "keywordsToAdd": ["keyword1", "keyword2"],
  "summaryTip": "Specific suggestion for summary...",
  "experienceTips": ["tip1", "tip2"],
  "gaps": ["gap1", "gap2"],
  "matchScore": 75
}

Return ONLY the JSON.`;

        const response = await generate(prompt);
        const cleaned = response.replace(/```json\n?|\n?```/g, '').trim();
        const suggestions = JSON.parse(cleaned);

        res.json({ success: true, suggestions });
    } catch (error) {
        console.error('Tailor error:', error);
        res.status(500).json({ error: error.message });
    }
});

// 6. Extract Keywords from Job
app.post('/api/ai/extract-keywords', async (req, res) => {
    try {
        const { jobDescription } = req.body;

        const prompt = `Extract key skills and keywords from this job description:

${jobDescription}

Categorize them:
1. Technical Skills (programming languages, tools, frameworks)
2. Soft Skills (communication, leadership, etc.)
3. Requirements (years of experience, education, certifications)
4. Nice-to-haves

Format as JSON:
{
  "technical": ["skill1", "skill2"],
  "soft": ["skill1", "skill2"],
  "requirements": ["req1", "req2"],
  "niceToHave": ["item1", "item2"]
}

Return ONLY the JSON.`;

        const response = await generate(prompt);
        const cleaned = response.replace(/```json\n?|\n?```/g, '').trim();
        const keywords = JSON.parse(cleaned);

        res.json({ success: true, keywords });
    } catch (error) {
        console.error('Keyword extraction error:', error);
        res.status(500).json({ error: error.message });
    }
});

// 7. Suggest Skills
app.post('/api/ai/suggest-skills', async (req, res) => {
    try {
        const { jobTitle, currentSkills, industry } = req.body;

        const prompt = `Suggest additional skills for a ${jobTitle} in ${industry || 'tech'} industry.

Current skills: ${currentSkills || 'None listed'}

Suggest 10-15 relevant skills they might be missing, categorized as:
1. Must-have (essential for the role)
2. Good-to-have (competitive advantage)
3. Emerging (trending in the industry)

Format as JSON:
{
  "mustHave": ["skill1", "skill2"],
  "goodToHave": ["skill1", "skill2"],
  "emerging": ["skill1", "skill2"]
}

Return ONLY the JSON.`;

        const response = await generate(prompt);
        const cleaned = response.replace(/```json\n?|\n?```/g, '').trim();
        const skills = JSON.parse(cleaned);

        res.json({ success: true, skills });
    } catch (error) {
        console.error('Skills suggestion error:', error);
        res.status(500).json({ error: error.message });
    }
});

// 8. ATS Score Check
app.post('/api/ai/ats-score', async (req, res) => {
    try {
        const { resumeData, jobDescription } = req.body;

        const prompt = `Analyze this resume for ATS (Applicant Tracking System) compatibility:

RESUME DATA:
${JSON.stringify(resumeData, null, 2)}

${jobDescription ? `TARGET JOB:\n${jobDescription}` : ''}

Evaluate and score (0-100) based on:
1. Keyword optimization
2. Format compatibility
3. Section completeness
4. Content quality
5. Job match (if job description provided)

Provide actionable feedback.

Format as JSON:
{
  "overallScore": 75,
  "breakdown": {
    "keywords": {"score": 80, "feedback": "..."},
    "format": {"score": 90, "feedback": "..."},
    "completeness": {"score": 70, "feedback": "..."},
    "quality": {"score": 75, "feedback": "..."},
    "jobMatch": {"score": 65, "feedback": "..."}
  },
  "missingItems": ["missing_section_or_skill_1", "missing_section_or_skill_2"],
  "topImprovements": ["improvement1", "improvement2", "improvement3"],
  "strengths": ["strength1", "strength2"]
}

Return ONLY the JSON.`;

        const response = await generate(prompt);
        const cleaned = response.replace(/```json\n?|\n?```/g, '').trim();
        const atsResult = JSON.parse(cleaned);

        res.json({ success: true, atsResult });
    } catch (error) {
        console.error('ATS score error:', error);
        res.status(500).json({ error: error.message });
    }
});

// 9. Fix Grammar & Tone
app.post('/api/ai/fix-text', async (req, res) => {
    try {
        const { text, context } = req.body;

        const prompt = `Improve this resume text for grammar, tone, and professionalism:

Original: "${text}"
Context: ${context || 'Resume section'}

Requirements:
- Fix any grammar or spelling errors
- Make the tone more professional
- Use active voice
- Be concise but impactful

Return ONLY the improved text, nothing else.`;

        const response = await generate(prompt);
        res.json({ success: true, improved: response.trim() });
    } catch (error) {
        console.error('Fix text error:', error);
        res.status(500).json({ error: error.message });
    }
});

// 10. Compare Resume to Job
app.post('/api/ai/compare', async (req, res) => {
    try {
        const { resumeData, jobDescription } = req.body;

        const prompt = `Compare this resume against the job description and identify gaps:

RESUME:
${JSON.stringify(resumeData, null, 2)}

JOB DESCRIPTION:
${jobDescription}

Analyze:
1. Skills match vs. missing
2. Experience alignment
3. Keyword coverage
4. Qualification gaps

Format as JSON:
{
  "matchPercentage": 70,
  "matchingSkills": ["skill1", "skill2"],
  "missingSkills": ["skill1", "skill2"],
  "experienceGaps": ["gap1", "gap2"],
  "recommendations": ["rec1", "rec2", "rec3"]
}

Return ONLY the JSON.`;

        const response = await generate(prompt);
        const cleaned = response.replace(/```json\n?|\n?```/g, '').trim();
        const comparison = JSON.parse(cleaned);

        res.json({ success: true, comparison });
    } catch (error) {
        console.error('Compare error:', error);
        res.status(500).json({ error: error.message });
    }
});

// 11. Generate Cover Letter
app.post('/api/ai/cover-letter', async (req, res) => {
    try {
        const { resumeData, jobDescription, companyName } = req.body;

        const prompt = `Write a professional cover letter:

CANDIDATE RESUME:
${JSON.stringify(resumeData, null, 2)}

JOB/COMPANY:
Company: ${companyName || 'the company'}
${jobDescription ? `Job Description: ${jobDescription}` : ''}

Requirements:
- 3-4 paragraphs
- Opening: Hook + position interest
- Body: 2-3 key qualifications with specific examples
- Closing: Call to action + enthusiasm
- Professional but personable tone
- NO generic filler phrases

Return ONLY the cover letter text.`;

        const response = await generate(prompt);
        res.json({ success: true, coverLetter: response.trim() });
    } catch (error) {
        console.error('Cover letter error:', error);
        res.status(500).json({ error: error.message });
    }
});

// 12. Generate Interview Questions
app.post('/api/ai/interview-prep', async (req, res) => {
    try {
        const { resumeData, jobDescription } = req.body;

        const prompt = `Generate likely interview questions and suggested answers based on:

RESUME:
${JSON.stringify(resumeData, null, 2)}

${jobDescription ? `JOB:\n${jobDescription}` : ''}

Generate 5 questions with answers:
1. About their experience
2. Technical/skill-based
3. Behavioral (STAR format)
4. About a specific project
5. Why this role/company

Format as JSON array:
[
  {
    "question": "...",
    "type": "Experience",
    "suggestedAnswer": "...",
    "tips": "..."
  }
]

Return ONLY the JSON array.`;

        const response = await generate(prompt);
        const cleaned = response.replace(/```json\n?|\n?```/g, '').trim();
        const questions = JSON.parse(cleaned);

        res.json({ success: true, questions });
    } catch (error) {
        console.error('Interview prep error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Start server if not running in Vercel/Serverless environment
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`🚀 AI Resume Backend running on http://localhost:${PORT}`);
        console.log(`🆓 Using Groq (FREE!) with Llama 3.1 70B`);
    });
}

// Export for Vercel
module.exports = app;
