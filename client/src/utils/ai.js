// AI Service - Frontend API client for AI features
// Use relative URL for deployment (Vercel will proxy /api requests)
const API_BASE = '/api/ai';

// Helper for API calls
async function aiRequest(endpoint, data) {
    try {
        const response = await fetch(`${API_BASE}${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            throw new Error('AI service unavailable');
        }

        return await response.json();
    } catch (error) {
        console.error('AI Request Error:', error);
        throw error;
    }
}

// 1. Generate Summary (returns 3 versions)
export async function generateSummary(keywords, jobTitle = '', experience = '') {
    const result = await aiRequest('/generate-summary', { keywords, jobTitle, experience });
    return result.summaries; // Array of {id, style, text}
}

// 2. Generate Experience Bullets
export async function generateBullets(jobTitle, company = '', basicDescription = '') {
    const result = await aiRequest('/generate-bullets', { jobTitle, company, basicDescription });
    return result.bullets; // Array of strings
}

// 2.5. Categorize Skills
export async function categorizeSkills(skills) {
    const result = await aiRequest('/categorize-skills', { skills });
    return result.categories; // {byType, byExpertise, simple}
}

// 3. Quantify Achievement
export async function quantifyText(text, context = '') {
    const result = await aiRequest('/quantify', { text, context });
    return result.improved; // String
}

// 4. Analyze Project
export async function analyzeProject(projectUrl = '', projectName = '', basicInfo = '') {
    const result = await aiRequest('/analyze-project', { projectUrl, projectName, basicInfo });
    return result.project; // {title, techStack, description}
}

// 5. Tailor Resume to Job
export async function tailorResume(resumeData, jobDescription) {
    const result = await aiRequest('/tailor-resume', { resumeData, jobDescription });
    return result.suggestions; // {keywordsToAdd, summaryTip, experienceTips, gaps, matchScore}
}

// 6. Extract Keywords from Job Description
export async function extractKeywords(jobDescription) {
    const result = await aiRequest('/extract-keywords', { jobDescription });
    return result.keywords; // {technical, soft, requirements, niceToHave}
}

// 7. Suggest Skills
export async function suggestSkills(jobTitle, currentSkills = '', industry = 'tech') {
    const result = await aiRequest('/suggest-skills', { jobTitle, currentSkills, industry });
    return result.skills; // {mustHave, goodToHave, emerging}
}

// 8. Get ATS Score
export async function getATSScore(resumeData, jobDescription = '') {
    const result = await aiRequest('/ats-score', { resumeData, jobDescription });
    return result.atsResult; // {overallScore, breakdown, topImprovements, strengths}
}

// 9. Fix Grammar & Tone
export async function fixText(text, context = '') {
    const result = await aiRequest('/fix-text', { text, context });
    return result.improved; // String
}

// 10. Compare Resume to Job
export async function compareResumeToJob(resumeData, jobDescription) {
    const result = await aiRequest('/compare', { resumeData, jobDescription });
    return result.comparison; // {matchPercentage, matchingSkills, missingSkills, experienceGaps, recommendations}
}

// 11. Generate Cover Letter
export async function generateCoverLetter(resumeData, jobDescription = '', companyName = '') {
    const result = await aiRequest('/cover-letter', { resumeData, jobDescription, companyName });
    return result.coverLetter; // String
}

// 12. Generate Interview Questions
export async function generateInterviewQuestions(resumeData, jobDescription = '') {
    const result = await aiRequest('/interview-prep', { resumeData, jobDescription });
    return result.questions; // Array of {question, type, suggestedAnswer, tips}
}

// Check if AI backend is available
export async function checkAIHealth() {
    try {
        const response = await fetch('/api/health');
        return response.ok;
    } catch {
        return false;
    }
}
