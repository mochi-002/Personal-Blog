import express, { Application, Request, Response } from 'express'
import 'dotenv/config'
import { guestRouter } from './routes/guest.router.js'
import { requestsLogger } from './middleware/logger.middleware.js'
import { adminRouter } from './routes/admin.router.js'
import { authRouter } from './routes/auht.router.js'
import { sessionMiddleware } from './middleware/auth.middleware.js'
import path, { dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

// init app
const app: Application = express()

// add middlewares
app.use(express.json())
app.use(express.urlencoded({ extended: true })) // This allows Express to understand HTML form submissions.
app.use(express.static(path.join(process.cwd(), 'public/css'))) // Static CSS
app.use(sessionMiddleware)
app.use(requestsLogger)

// views
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

// session
app.use((req, res, next) => {
  res.locals.isAdmin = Boolean(req.session?.isAdmin)
  next()
})
app.get('/', (req: Request, res: Response) => res.redirect('/home'))

// routes
app.use('/', authRouter)
app.use('/', guestRouter)
app.use('/', adminRouter)

app.use((req: Request, res: Response) => {
  res.status(404).render('404')
})

export default app
