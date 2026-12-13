import { sendTextMessage } from '../services/whatsapp.service'

export const handleButtonMessage = async (message: any, from: string) => {
  const buttonId = message.interactive.button_reply.id
  const title = message.interactive.button_reply.title

  console.log('🔘 Button clicked:', buttonId, title)

  switch (buttonId) {
    case 'BOOK_APPOINTMENT':
      await sendTextMessage(from, '📅 Starting appointment booking...')
      break

    case 'HELP':
      await sendTextMessage(from, 'ℹ️ Type "hi" to see options again')
      break

    default:
      await sendTextMessage(from, '❌ Unknown option selected')
  }
}
