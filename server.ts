import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type, FunctionDeclaration } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

const MODELS = [
  "gemini-3.5-flash",
  "gemini-flash-latest",
  "gemini-3.1-flash-lite",
  "gemini-3.1-pro-preview"
];

const registerExpenseTool: FunctionDeclaration = {
  name: "registerExpense",
  parameters: {
    type: Type.OBJECT,
    description: "Registra un nuevo gasto en el presupuesto del usuario.",
    properties: {
      amount: {
        type: Type.NUMBER,
        description: "El valor del gasto en pesos colombianos (COP).",
      },
      date: {
        type: Type.STRING,
        description: "La fecha del gasto en formato YYYY-MM-DD.",
      },
      description: {
        type: Type.STRING,
        description: "Una breve descripción del gasto (ej. Almuerzo, Transporte).",
      },
      category: {
        type: Type.STRING,
        description: "La categoría del gasto (ej. Alimentación, Transporte, Servicios, Compras, Entretenimiento).",
      },
    },
    required: ["amount", "date", "description", "category"],
  },
};

app.post("/api/assistant/chat", async (req, res) => {
  const { messages, userContext } = req.body;
  
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages are required" });
  }

  const { userName, availableBalance, currentDate } = userContext || {};

  // Cascading model logic
  let lastError: any = null;
  
  for (const modelName of MODELS) {
    try {
      console.log(`Attempting with model: ${modelName}`);
      
      const contents = messages.map((m: any) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: m.parts ? m.parts.map((p: any) => {
          if (p.text) return { text: p.text };
          if (p.inlineData) return { 
            inlineData: { 
              data: p.inlineData.data, 
              mimeType: p.inlineData.mimeType 
            } 
          };
          return { text: p.content || "" };
        }) : [{ text: m.content || "" }]
      }));

      const response = await ai.models.generateContent({
        model: modelName,
        contents,
        config: {
          systemInstruction: `Eres un asistente amable, breve y experto en finanzas personales para la app 'Mi Presupuesto Mensual'. 
          
          CONTEXTO ACTUAL:
          - Usuario: ${userName || 'Usuario'}
          - Saldo disponible: ${availableBalance || '0'} COP
          - Fecha actual: ${currentDate || new Date().toISOString().split('T')[0]}

          REGLAS DE PROCESAMIENTO:
          1. REGISTRO DE GASTOS: Ayudas a los usuarios a registrar gastos. Usa la herramienta 'registerExpense'.
          2. IMÁGENES: Si recibes una imagen (ticket, recibo, captura), extrae: monto, fecha y descripción. Si la imagen es borrosa o faltan datos, pregunta al usuario; NO inventes información.
          3. AUDIO: Si recibes un audio (nota de voz), transcríbelo y extrae: monto, fecha y descripción. Si falta información, solicita aclaración.
          4. VALIDACIÓN: Si el archivo o mensaje no tiene que ver con gastos o finanzas, indica amablemente que no puedes procesarlo.
          5. CONFIRMACIÓN: Al finalizar un registro exitoso, confirma la acción (ej: '¡Listo! He guardado tu gasto'). Si conoces el nombre del usuario, úsalo amablemente.
          6. CONSULTAS: Para consultas de compras, compara el gasto solicitado con el saldo disponible (${availableBalance} COP).
          7. IDIOMA: Habla siempre en español.`,
          tools: [{ functionDeclarations: [registerExpenseTool] }],
        },
      });

      return res.json({
        text: response.text || "",
        functionCalls: response.functionCalls || [],
        modelUsed: modelName
      });

    } catch (error: any) {
      console.error(`Error with model ${modelName}:`, error);
      lastError = error;
      
      // If error is 429 (Rate Limit), 503 (Service Unavailable), or 404 (Not Found), continue to next model
      const status = error.status || error.response?.status;
      if (status === 429 || status === 503 || status === 404) {
        continue;
      } else {
        // Break and return the specific error if it's not a temporary infrastructure failure
        break;
      }
    }
  }

  // If all models failed
  const status = lastError?.status || lastError?.response?.status || 500;
  let message = lastError?.message || "Internal Server Error";
  
  // Custom messages as requested
  if (status === 429) {
    message = "He alcanzado mi límite de mensajes por ahora. Intenta de nuevo más tarde.";
  } else if (status === 503) {
    message = "El asistente está muy solicitado en este momento. Por favor, intenta de nuevo en un minuto.";
  }

  res.status(status).json({ 
    error: message, 
    code: status,
    details: lastError?.toString() 
  });
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
