import { Router } from 'express';
import { ClaimController } from '../controllers/claimController.js';
import { EmergencyController } from '../controllers/emergencyController.js';
import { ChatController } from '../controllers/chatController.js';

const router = Router();

// World ID Signature
router.post('/worldid/rp-signature', ClaimController.generateSignature);

// Claim Flow (Chainlink CRE Proxy)
router.post('/claim', ClaimController.startClaim);

// Emergency / Panic Button
router.post('/emergency', EmergencyController.handleEmergency);

// AI Chat Proxy
router.post('/chat', ChatController.handleChat);

export default router;
