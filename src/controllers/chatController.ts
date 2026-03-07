import { Request, Response } from 'express';
import { AiService } from '../services/aiService.js';

export class ChatController {
  static async handleChat(req: Request, res: Response) {
    const { message, language = 'es' } = req.body;
    
    if (!message) {
      res.status(400).json({ error: "Message is required" });
      return;
    }
    
    const result = await AiService.chat(message, language);
    res.json(result);
  }
}
