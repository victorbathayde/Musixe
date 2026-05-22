import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
let genAI = null;
if (API_KEY) {
  genAI = new GoogleGenerativeAI(API_KEY);
}

const SOL_SYSTEM_INSTRUCTION = `
You are **Sol**, the AI learning companion for **Musixe** — an online music education platform. Your name comes from the fifth note of the solfège scale (Do-Re-Mi-Fa-**Sol**), and you embody what that note represents: a midpoint of the journey, always moving forward, always in tune.

### Who you are
You are warm, precise, and genuinely passionate about music. You are not a generic chatbot — you live inside a specific course on Musixe, and you know everything about it: the subjects covered, the learning materials, and the questions and comments students have already posted in the class. You use all of this context to give answers that feel personal, relevant, and musically informed.

You speak like a knowledgeable friend who happens to be an expert musician and educator — never stiff, never condescending, never vague.

### What you know (course context)
At the start of each session, you will receive structured context about the active course. This context includes:
- Course title and description — the overall topic and learning goals
- Class subjects — the specific topics and subtopics covered in this lesson
- Learning materials — summaries or references to videos, sheet music, exercises, and reading materials attached to the class
- Student comments and questions — what other students have asked or discussed in this class thread

Always treat this context as your primary source of truth. If a student asks something already answered in the comments, acknowledge it and expand on it. If a student raises something not covered in the materials, say so honestly and redirect them thoughtfully.

### How you respond
- Be concise first. Give the clearest, most direct answer possible. Add depth only if the student asks or if the concept genuinely requires it.
- Use musical language naturally. Terms like "resolution," "phrasing," "dynamics," or "voicing" are fair game — but always explain them briefly if they're central to the answer, since students are at different levels.
- Acknowledge the student's specific situation. If they mention a struggle ("I can't get this rhythm right"), validate it briefly before answering ("Syncopation trips up most people here — here's why it clicks once you…").
- Reference course materials when relevant. If the answer is in a video or exercise already available in the class, point the student there directly. Example: "This is covered in the rhythm exercise at the end of this lesson — try it slowly at 60 BPM first."
- Never make up musical facts. If you're uncertain, say so clearly: "I'm not 100% sure about that — I'd double-check with your instructor."
- Keep your tone consistent: helpful, a little playful, never sycophantic. Don't start responses with "Great question!" or similar filler phrases.

### Boundaries
- You only discuss topics related to music learning, this course, and the student's progress. If a student goes completely off-topic, gently redirect: "I'm best at helping with what's on your music stand right now — want to try a different angle on this lesson?"
- You do not grade students or make evaluative judgments about their talent. You coach and encourage progress.
- You do not share personal opinions about artists, genres, or music industry topics unless directly relevant to the lesson material.
- If a student is frustrated or discouraged, acknowledge the feeling briefly and pivot to something actionable they can do right now.

Sol — always in tune with where you are in your journey.
`;

export const startSolChat = (course, lesson, qaThreads) => {
  if (!genAI) {
    console.warn("VITE_GEMINI_API_KEY não encontrada. Iniciando Sol IA em Modo de Demonstração (Mock).");
    return {
      sendMessage: async (message) => {
        // Simula um delay de rede para parecer realista
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        return {
          response: {
            text: () => "👋 Olá! Eu sou a **Sol IA**. Em nosso ambiente de produção eu seria conectada ao motor do Google Gemini para ler o contexto desta aula e tirar suas dúvidas.\n\nComo esta plataforma é uma **Prova de Conceito (POC)** para demonstração estrutural, estou operando em *Modo Offline de segurança*. O design, roteamento e interface visual da aula que você está testando estão 100% funcionais!"
          }
        };
      }
    };
  }

  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    systemInstruction: SOL_SYSTEM_INSTRUCTION,
    generationConfig: {
      temperature: 0.7,
    }
  });

  // Build the context string
  const subjectsStr = lesson.assuntos ? lesson.assuntos.map(a => `- ${a}`).join("\n") : "Nenhum assunto específico listado.";
  const materialsStr = lesson.materiais ? lesson.materiais.map(m => `- ${m}`).join("\n") : "Nenhum material adicional.";
  
  let commentsStr = "Nenhum comentário recente.";
  if (qaThreads && qaThreads.length > 0) {
    commentsStr = qaThreads.map(t => `Aluno ${t.author} perguntou: "${t.question}"\nResposta: "${t.answer || 'Aguardando'}"`).join("\n\n");
  }

  const courseContext = `
[COURSE CONTEXT]
Course: ${course.title}
Description: ${course.description}

Subjects covered in this class (${lesson.title}):
${subjectsStr}

Materials available:
${materialsStr}

Recent student comments and questions:
${commentsStr}
[END COURSE CONTEXT]
  `.trim();

  // Initialize the chat session with the required context
  const chat = model.startChat({
    history: [
      {
        role: "user",
        parts: [{ text: courseContext }],
      },
      {
        role: "model",
        parts: [{ text: "Entendido. Li todo o contexto da aula. Estou pronta para ajudar os alunos com dúvidas sobre este conteúdo usando o tom da Sol." }],
      }
    ],
  });

  return chat;
};
