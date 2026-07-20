import { Router } from 'express'
import { listPosts, getPost, createPost, deletePost, addComment, toggleLike } from '../controllers/communityController'
import { requireAuth, optionalAuth } from '../middleware/auth'

const router = Router()

router.get('/', listPosts)
router.get('/:id', getPost)
router.post('/', requireAuth, createPost)
router.delete('/:id', requireAuth, deletePost)
router.post('/:id/comments', requireAuth, addComment)
router.post('/:id/like', requireAuth, toggleLike)

export default router
