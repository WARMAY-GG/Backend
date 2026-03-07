import { env } from '../config/env.js';

export class AiService {
  static async chat(message: string, language: 'es' | 'qu' | 'ay') {
    const riskKeywords = ['sangrado', 'dolor fuerte', 'sangre', 'hemorragia', 'contracciones fuertes'];
    const riskDetected = riskKeywords.some(keyword => message.toLowerCase().includes(keyword));
    
    let response = '';
    
    if (riskDetected) {
      response = language === 'es' 
        ? "⚠️ Se ha detectado un síntoma de riesgo. Por favor, presiona el BOTÓN DE PÁNICO inmediatamente."
        : "⚠️ Riesgo detectado. Presiona el botón de emergencia.";
    } else {
      // Mocking Claude response
      response = `[Claude Mock] Entiendo tu mensaje: "${message}". Todo parece estar bien, pero sigue monitoreando tus síntomas.`;
    }
    
    return {
      response,
      riskDetected
    };
  }
}
