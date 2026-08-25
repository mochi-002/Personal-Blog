import { Application } from 'express'
import 'dotenv/config'
import { logger, serverLogger } from '../middleware/logger.middleware.js'

export function startServer(app: Application): void {
  try {
    const PORT = Number(process.env.PORT) || 3000
    app.listen(PORT, () => {
      serverLogger(PORT)
    })
  } catch (err) {
    logger.error('Failed to start server:')
    logger.error(`${err}`)
    process.exit(1)
  }
}
