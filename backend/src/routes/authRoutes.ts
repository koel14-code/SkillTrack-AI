import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { signToken } from '../lib/auth.js'

const router = Router()

const users = [
  {
    id: 'user-1',
    email: 'admin@skilltrack.ai',
    passwordHash: bcrypt.hashSync('Admin@123', 10),
    role: 'ADMIN',
  },
  {
    id: 'user-2',
    email: 'student@skilltrack.ai',
    passwordHash: bcrypt.hashSync('Student@123', 10),
    role: 'STUDENT',
  },
]

router.post('/register', async (req, res) => {
  const { email, password, role = 'STUDENT' } = req.body

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' })
  }

  const exists = users.some((user) => user.email === email)
  if (exists) {
    return res.status(409).json({ message: 'User already exists.' })
  }

  const passwordHash = await bcrypt.hash(password, 10)
  const user = {
    id: `user-${Date.now()}`,
    email,
    passwordHash,
    role,
  }

  users.push(user)

  return res.status(201).json({
    user: { id: user.id, email, role },
    token: signToken({ userId: user.id, email, role }),
  })
})

router.post('/login', async (req, res) => {
  const { email, password } = req.body

  const user = users.find((entry) => entry.email === email)
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials.' })
  }

  const valid = await bcrypt.compare(password, user.passwordHash)
  if (!valid) {
    return res.status(401).json({ message: 'Invalid credentials.' })
  }

  return res.json({
    user: { id: user.id, email: user.email, role: user.role },
    token: signToken({ userId: user.id, email: user.email, role: user.role }),
  })
})

export default router
