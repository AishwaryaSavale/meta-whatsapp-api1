import { Request, Response } from 'express'
import { flowEncryptionService } from '../services/flow_encryption.service'

export const handleFlowDataExchange = async (req: Request, res: Response) => {
  console.log('📥 Flow request received')
  console.log('RAW BODY:', req.body)

  const body = req.body

  /**
   * 🩺 HEALTH CHECK / NON-ENCRYPTED REQUEST
   * Meta does NOT send encrypted fields
   */
  if (
    body?.action === 'INIT' ||
    !body?.encrypted_flow_data ||
    !body?.encrypted_aes_key ||
    !body?.initial_vector
  ) {
    console.log('🩺 Plain Flow request (INIT / health check)')

    return res.status(200).json({
      version: '3.0',
      screen: 'WELCOME_SCREEN',
      data: {}
    })
  }

  /**
   * 🔐 ENCRYPTED FLOW REQUEST
   */
  try {
    const decryptedPayload = flowEncryptionService.decryptRequest(
      body.encrypted_flow_data,
      body.encrypted_aes_key,
      body.initial_vector
    )

    console.log('🔓 Decrypted payload:', decryptedPayload)

    const responsePayload = {
      version: '3.0',
      screen: 'WELCOME_SCREEN',
      data: {
        name: decryptedPayload?.data?.name || ''
      }
    }

    const encryptedResponse = flowEncryptionService.encryptResponse(
      responsePayload,
      body.encrypted_aes_key,
      body.initial_vector
    )

    res.setHeader('Content-Type', 'text/plain')
    return res.status(200).send(encryptedResponse)
  } catch (error) {
    console.error('❌ Flow processing failed', error)
    return res.status(500).send('Flow error')
  }
}
