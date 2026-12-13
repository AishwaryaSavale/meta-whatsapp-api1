import {
  sendButtonMessage,
  sendDocumentMessage,
  sendFlowTemplate,
  sendImageMessage,
  sendTextMessage,
} from '../services/whatsapp.service'

export const handleTextMessage = async (message: any, from: string) => {
  const text = message.text.body.toLowerCase()
  console.log('📝 Text received:', text)

  if (text === 'hi') {
    // // 1️⃣ Send image first
    // await sendImageMessage(
    //   from,
    //   'https://navantra.in/assets/main-logo-BIzyYu_N.png',
    //   '👋 Welcome to Navantra Team'
    // )
    //  // 📄 Send brochure PDF
    // await sendDocumentMessage(
    //   from,
    //   'https://yourdomain.com/brochure.pdf',
    //   'Hospital_Brochure.pdf'
    // )

    // 2️⃣ Then send buttons
    await sendButtonMessage(from, 'Choose an option 👇', [
      { id: 'BOOK_APPOINTMENT', title: '📅 Book Appointment' },
      { id: 'HELP', title: '❓ Help' },  
    ])
    
  }
  
  if (text === 'flow') {
    await sendFlowTemplate(from)
    return
  }

}
