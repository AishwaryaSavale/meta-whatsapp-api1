import { Request, Response } from 'express'
import { markMessageAsRead, sendMessage } from '../services/whatsapp.service'
import { handleTextMessage } from '../handlers/text.handler'
import { handleButtonMessage } from '../handlers/button.handler'

export const verifyWebhook = (req: Request, res: Response) => {
  const VERIFY_TOKEN = process.env.WEBHOOK_VERIFY_TOKEN?.trim()

  const mode = req.query['hub.mode'] as string
  const token = req.query['hub.verify_token'] as string
  const challenge = req.query['hub.challenge'] as string

  console.log('🔍 Webhook verification request:')
  console.log('  Mode:', mode)
  console.log('  Token received:', token)
  console.log('  Token expected:', VERIFY_TOKEN)
  console.log('  Challenge:', challenge)

  if (!VERIFY_TOKEN) {
    console.log('⚠️  WEBHOOK_VERIFY_TOKEN is NOT set in environment variables')
  }

  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    console.log('✅ Webhook verified successfully!')
    return res.status(200).send(challenge)
  }

  console.log('❌ Webhook verification failed')
  return res.sendStatus(403)
}


export const handleWebhook = async (req: Request, res: Response) => {
  try {
    const message =
      req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0]

    if (!message) return res.sendStatus(200)

    await markMessageAsRead(message.id)

    if (message.type === 'text') {
      await handleTextMessage(message, message.from)
    }

   
    if (message.type === 'interactive' && message.interactive?.type === 'button_reply') {
      await handleButtonMessage(message, message.from)
    }

    if (message.type === 'text') {
      await handleTextMessage(message, message.from)
    }


    res.sendStatus(200)
  } catch (err) {
    console.error('❌ Webhook error:', err)
    res.sendStatus(500)
  }
}