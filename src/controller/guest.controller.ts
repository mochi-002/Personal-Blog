import asyncHandler from 'express-async-handler'
import type { Request, Response } from 'express'
import { getArticle, listArticles } from '../services/articleStore.services.js'
import { formatDate } from '../utils/format.utils.js'

export const getAllArticles = asyncHandler(
  async (req: Request, res: Response) => {
    const articles = await listArticles()
    const withDates = articles.map((a) => ({
      ...a,
      displayDate: formatDate(a.publishedAt),
    }))
    res.render('guest/home', { articles: withDates })
  },
)

export const getArticleById = asyncHandler(
  async (req: Request, res: Response) => {
    const article = await getArticle(req.params.id as string)

    if (!article) {
      res.status(404).render('404')
      return
    }

    res.render('guest/article', {
      article: { ...article, displayDate: formatDate(article.publishedAt) },
    })
  },
)
