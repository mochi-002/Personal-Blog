import asyncHandler from 'express-async-handler'
import type { Request, RequestHandler, Response } from 'express'
import {
  getArticle,
  listArticles,
  updateArticle,
  deleteArticle,
  createArticle,
} from '../services/articleStore.services.js'
import { Article, ArticleInput } from '../utils/types.utils.js'
import { formatDate } from '../utils/format.utils.js'

export const getAll = asyncHandler(async (req: Request, res: Response) => {
  const articles = await listArticles()
  const withDates = articles.map((a) => ({
    ...a,
    dislayDate: formatDate(a.publishedAt),
  }))
  res.render('admin/dashboard', { articles: withDates })
})

// renders the empty "New Article" form
export const showAddForm = asyncHandler(async (req: Request, res: Response) => {
  res.render('admin/add', { error: null })
})

// handles the "New Article" form submission
export const create = asyncHandler(async (req: Request, res: Response) => {
  // Partial -> make all fields opitonal
  const { title, content, publishedAt } = req.body as Partial<ArticleInput>

  if (!title || !content || !publishedAt) {
    res.status(400).render('admin/add', {
      error: `Title, content, and data are all required.`,
    })
    return
  }

  await createArticle({
    title,
    content,
    publishedAt,
  })
  res.redirect('/admin')
})

// renders the "Update Article" form, prefilled
export const showEditForm = asyncHandler(
  async (req: Request, res: Response) => {
    const article = await getArticle(req.params.id as string)
    if (!article) {
      res.status(404).render('404')
      return
    }
    res.render('admin/edit', { article, error: null })
  },
)

export const edit = asyncHandler(async (req: Request, res: Response) => {
  const { title, content, publishedAt } = req.body as Partial<ArticleInput>

  if (!title || !content || !publishedAt) {
    res.status(400).render('admin/edit', {
      article: { id: req.params.id, title, content, publishedAt },
      error: 'Title, content, and date are all required.',
    })
    return
  }

  const updatedArticle = await updateArticle(req.params.id as string, {
    title,
    content,
    publishedAt,
  })

  if (!updatedArticle) {
    res.status(404).render('404')
    return
  }

  res.redirect('/admin')
})

export const remove = asyncHandler(async (req: Request, res: Response) => {
  await deleteArticle(req.params.id as string)
  res.redirect('/admin')
})
