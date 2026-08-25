import { Router } from 'express'
import { showLogin, login, logout } from '../controller/auth.controller.js'

const router: Router = Router()

router.get('/login', showLogin)
router.post('/login', login)
router.post('/logout', logout)

export { router as authRouter }
