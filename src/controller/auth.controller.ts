import expressAsyncHandler from 'express-async-handler'
import type { Request, Response } from 'express'
import 'dotenv/config'

const ADMIN_USERNAME = process.env.ADMIN_USERNAME!
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD!

export const showLogin = expressAsyncHandler(
  async (req: Request, res: Response) => {
    res.render('admin/login', { error: null })
  },
)

export const login = expressAsyncHandler(
  async (req: Request, res: Response) => {
    const { username, password } = req.body as {
      username?: string
      password?: string
    }

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      req.session.isAdmin = true
      res.redirect('/admin')
      return
    }

    res
      .status(401)
      .render('admin/login', { error: `Invalid username or password` })
  },
)

export const logout = expressAsyncHandler(
  async (req: Request, res: Response) => {
    req.session.destroy(() => {
      res.redirect('/login')
    })
  },
)
