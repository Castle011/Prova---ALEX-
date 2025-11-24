import { GoogleGenAI } from "@google/genai";
import { InspectionCategory, VehicleData } from "../types";

// Helper to format the prompt
const createPrompt = (vehicle: VehicleData, checklist: InspectionCategory[]) => {
  const issues = checklist.flatMap(cat => 
    cat.items
      .filter(item => item.status === 'attention' || item.status === 'critical')
      .map(item => ({
        category: cat.title,
        item: item.label,
        status: item.status,
        note: item.notes
      }))
  );

  return `
    Atue como um Especialista Automotivo Sênior e Engenheiro Mecânico.
    Gere um relatório técnico ("Laudo Técnico de Inspeção Veicular") em formato Markdown para o veículo abaixo.

    VEÍCULO:
    ${vehicle.make} ${vehicle.model} (${vehicle.year})
    Placa: ${vehicle.plate}
    KM: ${vehicle.odometer}

    PROBLEMAS ENCONTRADOS:
    ${JSON.stringify(issues, null, 2)}

    INSTRUÇÕES:
    1. Se não houver problemas (array vazio), parabenize o dono pela manutenção impecável.
    2. Use linguagem técnica apropriada (ex: "Desgaste acentuado no material de atrito", "Fadiga de componentes", "Risco de colapso estrutural").
    3. Separe por: "Resumo Geral", "Itens Críticos (Ação Imediata)", "Itens de Atenção (Planejamento)" e "Conclusão Técnica".
    4. Para cada item crítico, explique brevemente a consequência técnica se não reparado (ex: "Risco de perda de eficiência de frenagem").
    5. Seja direto e profissional.
  `;
};

export const generateTechnicalReport = async (vehicle: VehicleData, checklist: InspectionCategory[]): Promise<string> => {
  if (!process.env.API_KEY) {
    return "Erro: API Key não encontrada no ambiente. Configure process.env.API_KEY.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = createPrompt(vehicle, checklist);
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.4, // Lower temperature for more consistent, professional technical output
      }
    });

    return response.text || "Não foi possível gerar o relatório.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Erro ao conectar com a Inteligência Artificial. Verifique sua conexão ou tente novamente.";
  }
};