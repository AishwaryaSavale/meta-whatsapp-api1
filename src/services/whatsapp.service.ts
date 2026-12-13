import axios from 'axios'
import { env } from '../config/env'


console.log('📞 PHONE NUMBER ID:', env.WHATSAPP_PHONE_NUMBER_ID)
console.log('🔑 ACCESS TOKEN:', env.WHATSAPP_ACCESS_TOKEN ? 'SET' : 'NOT SET')

const ACCESS_TOKEN = env.WHATSAPP_ACCESS_TOKEN
const WHATSAPP_API_URL = `https://graph.facebook.com/v22.0/${env.WHATSAPP_PHONE_NUMBER_ID}/messages`


const headers = {
  Authorization: `Bearer ${ACCESS_TOKEN}`,
  'Content-Type': 'application/json',
}

/* Send message centrally to whatsApp api */
export const sendMessage = async (payload: any) => {
  const { data } = await axios.post(WHATSAPP_API_URL, payload, { headers })
  return data
}

/* Send text message */
export const sendTextMessage = async (to: string, text: string) => {
  return sendMessage({
    messaging_product: 'whatsapp',
    to,
    type: 'text',
    text: { body: text },
  })
}

/* Send Button message */
export const sendButtonMessage = async (to: string, bodyText: string, buttons: { id: string; title: string }[]) => {
  return sendMessage({
    messaging_product: 'whatsapp',
    to,
    type: 'interactive',
    interactive: {
      type: 'button',
      body: {
        text: bodyText,
      },
      action: {
        buttons: buttons.map((btn) => ({
          type: 'reply',
          reply: {
            id: btn.id,
            title: btn.title,
          },
        })),
      },
    },
  })
}

/* Send image message *same for video (Send video message) */
export const sendImageMessage = async (
  to: string,
  imageUrl: string,
  caption?: string
) => {
  return sendMessage({
    messaging_product: 'whatsapp',
    to,
    type: 'image',
    image: {
      link: imageUrl,
      caption,
    },
  })
}

/* Send PDF document message */
export const sendDocumentMessage = async (
  to: string,
  pdfUrl: string,
  filename?: string
) => {
  return sendMessage({
    messaging_product: 'whatsapp',
    to,
    type: 'document',
    document: {
      link: pdfUrl,
      filename,
    },
  })
}


export const markMessageAsRead = async (messageId: string) => {
  return sendMessage({
    messaging_product: 'whatsapp',
    status: 'read',
    message_id: messageId,
  })
}


export const sendFlowTemplate = async (to: string) => {
  const payload = {
    messaging_product: 'whatsapp',
    to,
    type: 'template',
    template: {
      name: 'healthcare_welcome_a_UTILITY_90a64',
      language: { code: 'en' },
      components: [
        {
          type: 'button',
          sub_type: 'flow',
          index: '0',
          parameters: [
            {
              type: 'action',
              action: {
                flow_id: env.FLOW_ID, // 👈 use env, not process.env directly
                flow_action: 'BOOK_APPOINTMENT',
              },
            },
          ],
        },
      ],
    },
  }

  await sendMessage(payload) // 🔥 THIS WAS MISSING
  console.log('✅ Flow template sent to:', to)
}
