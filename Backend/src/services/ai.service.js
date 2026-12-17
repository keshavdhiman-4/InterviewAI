const { GoogleGenAI } = require("@google/genai")
const puppeteer = require("puppeteer")

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
})

const MODEL_FALLBACKS = [
    "gemini-3.5-flash-lite",
    "gemini-3.1-flash-lite",
    "gemini-3-flash-preview",
    "gemini-flash-lite-latest"
];

function isTransientAiError(err) {
    const status = err?.status || err?.code;
    const msg = String(err?.message || "");
    return (
        status === 503 ||
        status === 429 ||
        status === 500 ||
        msg.includes("503") ||
        msg.includes("429") ||
        msg.includes("UNAVAILABLE") ||
        msg.includes("high demand") ||
        msg.includes("RESOURCE_EXHAUSTED")
    );
}

async function generateWithFallback({ contents, config }) {
    let lastError;
    for (const model of MODEL_FALLBACKS) {
        try {
            return await ai.models.generateContent({
                model,
                contents,
                config
            });
        } catch (err) {
            lastError = err;
            if (!isTransientAiError(err)) {
                throw err;
            }
            console.warn(`Model ${model} unavailable (${err?.status || "transient"}), trying fallback...`);
            await new Promise((r) => setTimeout(r, 400));
        }
    }
    const friendly = new Error("AI service is temporarily experiencing high demand. Please try again in a few seconds.");
    friendly.status = 503;
    friendly.cause = lastError;
    throw friendly;
}


const nativeGeminiSchema = {
    type: "object",
    properties: {
        matchScore: { type: "integer" },
        title: { type: "string" },
        technicalQuestions: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    question: { type: "string" },
                    intention: { type: "string" },
                    answer: { type: "string" }
                },
                required: ["question", "intention", "answer"]
            }
        },
        behavioralQuestions: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    question: { type: "string" },
                    intention: { type: "string" },
                    answer: { type: "string" }
                },
                required: ["question", "intention", "answer"]
            }
        },
        skillGaps: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    skill: { type: "string" },
                    severity: { type: "string", enum: ["low", "medium", "high"] }
                },
                required: ["skill", "severity"]
            }
        },
        preparationPlan: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    day: { type: "integer" },
                    focus: { type: "string" },
                    tasks: {
                        type: "array",
                        items: { type: "string" }
                    }
                },
                required: ["day", "focus", "tasks"]
            }
        }
    },
    required: ["matchScore", "title", "technicalQuestions", "behavioralQuestions", "skillGaps", "preparationPlan"]
};

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {
    const prompt = `Act as an expert technical interviewer and recruiter. Evaluate the candidate against the job description and generate a highly detailed JSON report. 

You MUST fully populate every field in the schema based on the following instructions:
1. matchScore: Calculate a realistic score from 0 to 100 representing how well the candidate's resume matches the job description.
2. title: The exact job title from the job description.
3. technicalQuestions: Generate 3 to 5 highly specific technical interview questions based on the candidate's tech stack and the job requirements.
4. behavioralQuestions: Generate 2 to 3 behavioral questions to test their cultural fit and soft skills.
5. skillGaps: Identify 2 to 3 missing technical skills or weaknesses based on the job description, and assign a severity (low, medium, high).
6. preparationPlan: Create a day-by-day study guide with focus areas and actionable tasks.

Candidate Details:
Resume: ${resume}
Self Description: ${selfDescription}
Job Description: ${jobDescription}`;

    const response = await generateWithFallback({
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: nativeGeminiSchema,
        }
    });

    return JSON.parse(response.text);
}


async function generatePdfFromHtml(htmlContent) {
    const browserWSEndpoint = process.env.BROWSERLESS_WS_ENDPOINT || "wss://chrome.browserless.io?token=2V5Ta2THW8pRlWx4fb56596acf5bbc51e9277dc3411c59920"
    const browser = await puppeteer.connect({
        browserWSEndpoint
    });
    try {
        const page = await browser.newPage();
        await page.setContent(htmlContent, { waitUntil: "domcontentloaded", timeout: 20000 })

        const pdfBuffer = await page.pdf({
            format: "A4",
            printBackground: true,
            margin: {
                top: "20mm",
                bottom: "20mm",
                left: "15mm",
                right: "15mm"
            }
        })

        return pdfBuffer
    } finally {
        await browser.close()
    }
}

const resumePdfNativeSchema = {
    type: "object",
    properties: {
        html: { type: "string" }
    },
    required: ["html"]
};

async function generateResumePdf({ resume, selfDescription, jobDescription }) {

    const prompt = `Generate resume for a candidate with the following details:
                        Resume: ${resume}
                        Self Description: ${selfDescription}
                        Job Description: ${jobDescription}

                        the response should be a JSON object with a single field "html" which contains the HTML content of the resume which can be converted to PDF using any library like puppeteer.
                        IMPORTANT HTML RULES:
                        - The HTML must be completely self-contained with an inline <style> tag.
                        - Use ONLY system/web-safe fonts (e.g., Arial, Helvetica, Georgia, sans-serif). Do NOT include external <link>, @import, <script>, Google Fonts, CDN URLs, or external images.
                        The resume should be tailored for the given job description and should highlight the candidate's strengths and relevant experience. The HTML content should be well-formatted and structured, making it easy to read and visually appealing.
                        The content of resume should be not sound like it's generated by AI and should be as close as possible to a real human-written resume.
                        you can highlight the content using some colors or different font styles but the overall design should be simple and professional.
                        The content should be ATS friendly, i.e. it should be easily parsable by ATS systems without losing important information.
                        The resume should not be so lengthy, it should ideally be 1-2 pages long when converted to PDF. Focus on quality rather than quantity and make sure to include all the relevant information that can increase the candidate's chances of getting an interview call for the given job description.
                    `

    const response = await generateWithFallback({
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: resumePdfNativeSchema,
        }
    })


    const jsonContent = JSON.parse(response.text)

    const pdfBuffer = await generatePdfFromHtml(jsonContent.html)

    return pdfBuffer

}

module.exports = { generateInterviewReport, generateResumePdf }