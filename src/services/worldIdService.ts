import { signRequest } from '@worldcoin/idkit/signing';
import { env } from '../config/env.js';

export class WorldIdService {
  static async generateRpSignature() {
    const action = 'warmay-claim';
    const signature = await signRequest(action, env.RP_SIGNING_KEY);
    
    return {
      ...signature,
      action,
      created_at: new Date().toISOString(),
      expires_at: new Date(Date.now() + 3600 * 1000).toISOString(), // 1 hour expiry
    };
  }
}
