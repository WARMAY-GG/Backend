import { Request, Response } from 'express';
import { SmsService } from '../services/smsService.js';

export class EmergencyController {
  static async handleEmergency(req: Request, res: Response) {
    const { lat, lng, symptom, contacts } = req.body;
    
    if (!lat || !lng || !symptom || !contacts) {
      res.status(400).json({ error: "Missing emergency details" });
      return;
    }
    
    const result = await SmsService.sendEmergencyAlert(lat, lng, symptom, contacts);
    res.json(result);
  }
}
