import { Router } from 'express'
import {
  getAllArticles,
  getArticleById,
} from '../controller/guest.controller.js'

const router: Router = Router()

router.get('/home', getAllArticles)
router.get('/article/:id', getArticleById)

export { router as guestRouter }
