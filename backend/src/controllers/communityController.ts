import { Response } from 'express'
import { AuthRequest } from '../middleware/auth'
import prisma from '../prisma'

export const listPosts = async (req: AuthRequest, res: Response) => {
  const { sort } = req.query
  const orderBy: any = sort === 'popular' ? { likesCount: 'desc' } : { createdAt: 'desc' }
  const posts = await prisma.communityPost.findMany({ orderBy, include: { user: { select: { id: true, name: true, avatar: true } }, _count: { select: { comments: true, likes: true } } } })
  res.json({ success: true, data: posts })
}

export const getPost = async (req: AuthRequest, res: Response) => {
  const post = await prisma.communityPost.findUnique({ where: { id: req.params.id }, include: { user: { select: { id: true, name: true, avatar: true } }, comments: { include: { user: { select: { id: true, name: true, avatar: true } } }, orderBy: { createdAt: 'asc' } }, likes: { select: { userId: true } } } })
  if (!post) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Post not found' } })
  res.json({ success: true, data: post })
}

export const createPost = async (req: AuthRequest, res: Response) => {
  const { title, content, tags } = req.body || {}
  if (!title || !content) return res.status(400).json({ success: false, error: { code: 'INVALID_PAYLOAD', message: 'Title and content required' } })
  const post = await prisma.communityPost.create({ data: { userId: req.userId!, title, content, tags: tags?.join(',') || '' }, include: { user: { select: { id: true, name: true, avatar: true } } } })
  res.status(201).json({ success: true, data: post })
}

export const deletePost = async (req: AuthRequest, res: Response) => {
  const post = await prisma.communityPost.findFirst({ where: { id: req.params.id, userId: req.userId } })
  if (!post) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Post not found' } })
  await prisma.communityPost.delete({ where: { id: req.params.id } })
  res.json({ success: true, data: { message: 'Post deleted' } })
}

export const addComment = async (req: AuthRequest, res: Response) => {
  const { content } = req.body || {}
  if (!content) return res.status(400).json({ success: false, error: { code: 'INVALID_PAYLOAD', message: 'Content required' } })
  const post = await prisma.communityPost.findUnique({ where: { id: req.params.id } })
  if (!post) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Post not found' } })
  await prisma.communityPost.update({ where: { id: req.params.id }, data: { commentsCount: { increment: 1 } } })
  const comment = await prisma.comment.create({ data: { postId: req.params.id, userId: req.userId!, content }, include: { user: { select: { id: true, name: true, avatar: true } } } })
  res.status(201).json({ success: true, data: comment })
}

export const toggleLike = async (req: AuthRequest, res: Response) => {
  const post = await prisma.communityPost.findUnique({ where: { id: req.params.id } })
  if (!post) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Post not found' } })
  const existing = await prisma.like.findUnique({ where: { postId_userId: { postId: req.params.id, userId: req.userId! } } })
  if (existing) {
    await prisma.like.delete({ where: { id: existing.id } })
    await prisma.communityPost.update({ where: { id: req.params.id }, data: { likesCount: { decrement: 1 } } })
    res.json({ success: true, data: { liked: false } })
  } else {
    await prisma.like.create({ data: { postId: req.params.id, userId: req.userId! } })
    await prisma.communityPost.update({ where: { id: req.params.id }, data: { likesCount: { increment: 1 } } })
    res.json({ success: true, data: { liked: true } })
  }
}
