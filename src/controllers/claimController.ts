import { Request, Response } from 'express';
import { WorldIdService } from '../services/worldIdService.js';
import { CreMockService } from '../services/creMockService.js';

export class ClaimController {
  static async generateSignature(req: Request, res: Response) {
    const signature = await WorldIdService.generateRpSignature();
    res.json(signature);
  }

  static async startClaim(req: Request, res: Response) {
    const { beneficiary, idkitResponse } = req.body;
    
    if (!beneficiary || !idkitResponse) {
      res.status(400).json({ error: "Missing beneficiary or idkitResponse" });
      return;
    }
    
    const result = await CreMockService.triggerClaimFlow(beneficiary, idkitResponse);
    res.json(result);
  }
}
