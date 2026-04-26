import { GoogleGenAI, Type } from "@google/genai";
import { ResumeData } from "../types";

export async function parseResumeWithAI(resumeText: string): Promise<ResumeData> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not defined");
  }

  const ai = new GoogleGenAI({ apiKey });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      {
        text: `Extract the following software developer portfolio information from the resume text below. 
        Format as JSON according to the schema provided. 
        Important: If the user explicitly asks to add "one more year of experience" in their prompt, ensure you increment their latest role's duration or add a new relevant entry to reflect a total of 1 year additional experience beyond what's written.
        
        Resume Text:
        ${resumeText}
        `,
      }
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          fullName: { type: Type.STRING },
          role: { type: Type.STRING },
          about: { type: Type.STRING },
          email: { type: Type.STRING },
          phone: { type: Type.STRING },
          location: { type: Type.STRING },
          socialLinks: {
            type: Type.OBJECT,
            properties: {
              github: { type: Type.STRING },
              linkedin: { type: Type.STRING },
              leetcode: { type: Type.STRING },
              portfolio: { type: Type.STRING }
            }
          },
          skills: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                category: { type: Type.STRING },
                items: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            }
          },
          techStack: { type: Type.ARRAY, items: { type: Type.STRING } },
          experience: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                company: { type: Type.STRING },
                role: { type: Type.STRING },
                duration: { type: Type.STRING },
                responsibilities: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            }
          },
          projects: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                techStack: { type: Type.ARRAY, items: { type: Type.STRING } },
                description: { type: Type.STRING },
                links: {
                  type: Type.OBJECT,
                  properties: {
                    github: { type: Type.STRING },
                    live: { type: Type.STRING }
                  }
                }
              }
            }
          },
          education: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                institution: { type: Type.STRING },
                degree: { type: Type.STRING },
                duration: { type: Type.STRING },
                details: { type: Type.STRING }
              }
            }
          },
          achievements: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING }
              }
            }
          },
          certifications: { type: Type.ARRAY, items: { type: Type.STRING } },
          services: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["fullName", "role", "about", "email", "phone"]
      }
    }
  });

  return JSON.parse(response.text);
}
