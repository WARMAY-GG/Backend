import { env } from '../config/env.js';

export class SmsService {
  static async sendEmergencyAlert(lat: number, lng: number, symptom: string, contacts: string[]) {
    console.log(`[Twilio Mock] Sending emergency SMS to: ${contacts.join(', ')}`);
    console.log(`[Twilio Mock] Alert: Emergency at (${lat}, ${lng}). Symptom: ${symptom}`);
    
    // Mocking Hospital API call
    console.log(`[Hospital API Mock] Dispatching ambulance to (${lat}, ${lng})`);
    
    return {
      alertId: crypto.randomUUID(),
      status: "dispatched",
      estimatedResponseTime: "5 mins"
    };
  }
}
