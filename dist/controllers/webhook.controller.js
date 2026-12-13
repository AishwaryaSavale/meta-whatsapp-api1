"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleWebhook = exports.verifyWebhook = void 0;
const verifyWebhook = (req, res) => {
    const VERIFY_TOKEN = process.env.WEBHOOK_VERIFY_TOKEN?.trim();
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];
    console.log('🔍 Webhook verification request:');
    console.log('  Mode:', mode);
    console.log('  Token received:', token);
    console.log('  Token expected:', VERIFY_TOKEN);
    console.log('  Challenge:', challenge);
    if (mode === 'subscribe' && token === VERIFY_TOKEN) {
        console.log('✅ Webhook verified successfully!');
        return res.status(200).send(challenge);
    }
    console.log('❌ Webhook verification failed');
    return res.sendStatus(403);
};
exports.verifyWebhook = verifyWebhook;
const handleWebhook = (req, res) => {
    console.log('📩 Incoming webhook:', JSON.stringify(req.body, null, 2));
    res.sendStatus(200);
};
exports.handleWebhook = handleWebhook;
