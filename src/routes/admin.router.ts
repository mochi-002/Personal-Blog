import { Router } from 'express'
import {
  create,
  edit,
  getAll,
  remove,
  showAddForm,
  showEditForm,
} from '../controller/admin.controller.js'
import { requireAuth } from '../middleware/requireAuth.middleware.js'

const router: Router = Router()

// every route below requires an authenticated admin session
router.use(requireAuth)

router.get('/admin', getAll)

router.get('/new', showAddForm)
router.post('/new', create)

router.get('/edit/:id', showEditForm)
// note: plain HTML forms can only submit GET/POST
router.post('/edit/:id', edit)

router.post('/delete/:id', remove)

export { router as adminRouter }
