/* eslint-disable no-console */

type LogMeta = Record<string, any>

const format = (level: string, message: string, meta?: LogMeta) => {
  const time = new Date().toISOString()

  if (meta) {
    console.log(
      `[${time}] ${level}: ${message}`,
      JSON.stringify(meta, null, 2)
    )
  } else {
    console.log(`[${time}] ${level}: ${message}`)
  }
}

const logger = {
  info(message: string, meta?: LogMeta) {
    format('INFO', message, meta)
  },

  warn(message: string, meta?: LogMeta) {
    format('WARN', message, meta)
  },

  error(message: string, meta?: LogMeta) {
    format('ERROR', message, meta)
  },

  debug(message: string, meta?: LogMeta) {
    if (process.env.NODE_ENV !== 'production') {
      format('DEBUG', message, meta)
    }
  },
}

export default logger
