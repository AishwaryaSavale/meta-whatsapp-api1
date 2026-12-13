import crypto from 'crypto'
import { env } from '../config/env'
import logger from '../config/logger'

/**
 * WhatsApp Flow Encryption Service
 * - RSA-OAEP-SHA256 to decrypt AES key
 * - AES-128-GCM to decrypt/encrypt payload
 * - IV FLIP is required ONLY for response encryption
 */
class FlowEncryptionService {
  private privateKey: string

  constructor() {
    const rawKey = env.WHATSAPP_FLOW_PRIVATE_KEY!.replace(/\\n/g, '\n')

    // const rawKey = env.WHATSAPP_FLOW_PRIVATE_KEY || ''
    this.privateKey = rawKey.replace(/\\n/g, '\n')

    if (!this.privateKey.includes('BEGIN PRIVATE KEY')) {
      throw new Error('❌ WHATSAPP_FLOW_PRIVATE_KEY not configured properly')
    }

    logger.info('✅ WhatsApp Flow private key loaded')
  }

  /* -------------------------------- RSA -------------------------------- */

decryptAesKey(encryptedAesKeyBase64: string): Buffer {
  return crypto.privateDecrypt(
    {
      key: this.privateKey,
      padding: crypto.constants.RSA_PKCS1_PADDING
    },
    Buffer.from(encryptedAesKeyBase64, 'base64')
    
  )
  
}




  /* ------------------------------ DECRYPT ------------------------------- */

  decryptRequest(
    encryptedFlowData: string,
    encryptedAesKey: string,
    initialVector: string
  ): any {
    try {
      const aesKey = this.decryptAesKey(encryptedAesKey)

      const iv = Buffer.from(initialVector, 'base64')
      const encrypted = Buffer.from(encryptedFlowData, 'base64')

      const authTag = encrypted.slice(encrypted.length - 16)
      const ciphertext = encrypted.slice(0, encrypted.length - 16)

      const decipher = crypto.createDecipheriv(
        'aes-128-gcm',
        aesKey,
        iv
      )
      decipher.setAuthTag(authTag)

      const decrypted = Buffer.concat([
        decipher.update(ciphertext),
        decipher.final(),
      ])

      return JSON.parse(decrypted.toString('utf8'))
    } catch (err: any) {
      logger.error('❌ Flow decrypt failed', err)
      throw err
    }
  }

  /* ------------------------------ ENCRYPT ------------------------------- */

  encryptResponse(
    responseData: any,
    encryptedAesKey: string,
    initialVector: string
  ): string {
    try {
      const aesKey = this.decryptAesKey(encryptedAesKey)

      const originalIV = Buffer.from(initialVector, 'base64')

      // 🚨 REQUIRED BY META → FLIP IV
      const flippedIV = Buffer.from(
        originalIV.map(b => (~b) & 0xff)
      )

      const cipher = crypto.createCipheriv(
        'aes-128-gcm',
        aesKey,
        flippedIV
      )

      const json = JSON.stringify(responseData)

      const encrypted = Buffer.concat([
        cipher.update(json, 'utf8'),
        cipher.final(),
      ])

      const authTag = cipher.getAuthTag()

      return Buffer.concat([encrypted, authTag]).toString('base64')
    } catch (err: any) {
      logger.error('❌ Flow encrypt failed', err)
      throw err
    }
  }
}

export const flowEncryptionService = new FlowEncryptionService()
