"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.env = {
    // WhatsApp
    WHATSAPP_ACCESS_TOKEN: process.env.WHATSAPP_ACCESS_TOKEN,
    WHATSAPP_PHONE_NUMBER_ID: process.env.WHATSAPP_PHONE_NUMBER_ID,
    WHATSAPP_BUSINESS_ACCOUNT_ID: process.env.WHATSAPP_BUSINESS_ACCOUNT_ID,
    WHATSAPP_APP_ID: process.env.WHATSAPP_APP_ID,
    WHATSAPP_APP_SECRET: process.env.WHATSAPP_APP_SECRET,
    FLOW_ID: process.env.FLOW_ID,
    WEBHOOK_VERIFY_TOKEN: process.env.WEBHOOK_VERIFY_TOKEN,
    WEBHOOK_URL: process.env.WEBHOOK_URL,
    WHATSAPP_FLOW_PRIVATE_KEY: process.env.WHATSAPP_FLOW_PRIVATE_KEY,
    // Misc
    LOG_LEVEL: process.env.LOG_LEVEL || 'info',
    BASE_URL: process.env.BASE_URL || 'http://localhost:3000',
};
