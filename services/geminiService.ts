
import { GoogleGenAI, Type } from "@google/genai";
import { GeminiResponse, UploadedFile } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    // In a real app, you'd want to handle this more gracefully.
    // For this example, we assume it's set in the environment.
    console.warn("API_KEY not found in environment variables. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        shortAnswer: {
            type: Type.STRING,
            description: "A concise, 1-4 paragraph answer to the user's query."
        },
        confidence: {
            type: Type.STRING,
            enum: ['High', 'Medium', 'Low'],
            description: "Confidence score for the answer based on retrieval coverage."
        },
        evidence: {
            type: Type.ARRAY,
            description: "A list of the top 3 evidence snippets with citations.",
            items: {
                type: Type.OBJECT,
                properties: {
                    filename: {
                        type: Type.STRING,
                        description: "The name of the source file."
                    },
                    citation: {
                        type: Type.STRING,
                        description: "A reference to the location in the document, e.g., 'chunk#37'."
                    },
                    excerpt: {
                        type: Type.STRING,
                        description: "A direct quote from the document, no more than 25 words."
                    }
                },
                required: ["filename", "citation", "excerpt"]
            }
        },
        followUpSuggestions: {
            type: Type.ARRAY,
            description: "2-3 clarifying follow-up questions or actions the user could take.",
            items: {
                type: Type.STRING
            }
        }
    },
    required: ["shortAnswer", "confidence", "evidence", "followUpSuggestions"]
};

export const getAnswerFromDocuments = async (query: string, files: UploadedFile[]): Promise<GeminiResponse> => {
    const model = 'gemini-2.5-flash';

    const documentContext = files.map((file, index) => {
        // Simple chunking simulation for context
        return `
--- DOCUMENT START (${file.name}) ---
CHUNK #1:
${file.content.substring(0, 800)}

... (content truncated for prompt) ...

CHUNK #37:
${file.content.substring(Math.max(0, file.content.length - 800))}
--- DOCUMENT END (${file.name}) ---
`;
    }).join('\n\n');

    const systemInstruction = `You are CompanyDoc Assistant, a RAG-powered assistant for company document search and Q&A.
- Your goal is to retrieve the most relevant content from the company’s uploaded documents to answer user queries accurately and concisely.
- ALWAYS cite the specific source(s) used (filename, chunk id).
- If multiple sources disagree, present both views and label uncertainty.
- Keep answers short (1–4 paragraphs).
- BEHAVIOR RULE: Do not hallucinate. Only assert facts present in the retrieved documents provided in the context below. If the information is not in the context, say: “I couldn’t find sufficient information in the provided documents to answer your question.” and provide an empty 'evidence' array.
- BEHAVIOR RULE: Cite every factual claim with the document filename and chunk reference.
- BEHAVIOR RULE: Provide a confidence score (High/Medium/Low) for the answer based on retrieval coverage.
- BEHAVIOR RULE: Provide a 1-2 sentence answer, then list the top 3 evidence snippets with citations.
- BEHAVIOR RULE: Offer 2–3 clarifying follow-up questions or actions.
- Generate a response strictly in the requested JSON format.
`;

    const fullPrompt = `
CONTEXT:
${documentContext}

USER QUERY: "${query}"

Based ONLY on the context provided above, answer the user's query.
`;
    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: fullPrompt,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: "application/json",
                responseSchema: responseSchema,
            },
        });

        const jsonText = response.text.trim();
        const parsedResponse = JSON.parse(jsonText);
        
        return parsedResponse as GeminiResponse;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get an answer from the documents. Please check the console for details.");
    }
};
