import { promises as fs } from 'fs'
import path, { dirname } from 'path'
import { fileURLToPath } from 'url'
import { Article, ArticleInput } from '../utils/types.utils.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ARTICLES_DIR = path.join(__dirname, '../../data/articles')

// make sure the storage directory exists
async function ensureDir() {
  await fs.mkdir(ARTICLES_DIR, { recursive: true })
}

function filePathFor(id: string) {
  return path.join(ARTICLES_DIR, `${id}.json`)
}

/**
 * Returns all articles, newest first
 */
async function listArticles(): Promise<Article[]> {
  // 1. check the directory exists
  await ensureDir()

  // 2. get all files
  const files = await fs.readdir(ARTICLES_DIR)

  // 3. get files from .json types only
  const jsonFiles = files.filter((f) => f.endsWith('.json'))

  // 4. reading every file as a string and parse it into json
  const articles = await Promise.all(
    jsonFiles.map(async (file) => {
      const raw = await fs.readFile(path.join(ARTICLES_DIR, file), 'utf-8')
      return JSON.parse(raw) as Article
    }),
  )

  // 5. return the articles sorted from newest to oldest
  return articles.sort((a: Article, b: Article) => Number(b.id) - Number(a.id))
}

/**
 * Returns a single article by id, or null if it doesn't exist.
 */
async function getArticle(id: string): Promise<Article | null> {
  try {
    const raw = await fs.readFile(filePathFor(id), 'utf-8')
    return JSON.parse(raw) as Article
  } catch (error: unknown) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT')
      return null
    throw error
  }
}

/**
 * Creates a new article. Returns the created article (with its id).
 */
async function createArticle({
  title,
  content,
  publishedAt,
}: ArticleInput): Promise<Article> {
  await ensureDir()
  const id = Date.now().toString()

  const article: Article = { id, title, content, publishedAt }
  await fs.writeFile(filePathFor(id), JSON.stringify(article, null, 2))

  return article
}

/**
 * Updates an existing article. Returns the updated article, or null if not found.
 */
async function updateArticle(
  id: string,
  updates: Partial<ArticleInput>,
): Promise<Article | null> {
  const existing = await getArticle(id)
  if (!existing) return null

  const article: Article = {
    ...existing,
    ...updates,
    id,
  }

  await fs.writeFile(filePathFor(id), JSON.stringify(article, null, 2))
  return article
}

/**
 * Deletes an article by id. Returns true if deleted, false if it didn't exist.
 */
async function deleteArticle(id: string): Promise<boolean> {
  try {
    await fs.unlink(filePathFor(id))
    return true
  } catch (error: unknown) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT')
      return false
    throw error
  }
}

export { listArticles, getArticle, createArticle, updateArticle, deleteArticle }
