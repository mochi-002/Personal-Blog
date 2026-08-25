import 'express-session'

declare module 'express-session' {
  interface SessionData {
    isAdmin: boolean
  }
}

export type Article = {
  id: string
  title: string
  content: string
  publishedAt: string
}

export type ArticleInput = {
  title: string
  content: string
  publishedAt: string
}
