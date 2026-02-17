import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

// Products route
app.get('/api/products', (req, res) => {
  res.json([
    { id: 1, name: 'Super T High Rise Skinny', price: 198, description: 'Premium high rise skinny jeans' },
    { id: 2, name: 'Bella High Rise Straight', price: 228, description: 'Elegant high rise straight leg jeans' },
    { id: 3, name: 'Marlow Bootcut', price: 248, description: 'Classic bootcut jeans' },
    { id: 4, name: 'Sofia High Rise Skinny', price: 218, description: 'Ultra-soft skinny jeans' }
  ])
})

// Cart route
app.get('/api/cart', (req, res) => {
  res.json({ items: [] })
})

// Orders route
app.get('/api/orders', (req, res) => {
  res.json([
    { id: 'ORD-001', customer: 'John Doe', total: 446, status: 'Pending' },
    { id: 'ORD-002', customer: 'Jane Smith', total: 198, status: 'Shipped' },
    { id: 'ORD-003', customer: 'Bob Wilson', total: 624, status: 'Delivered' }
  ])
})

// Auth routes
app.post('/api/auth/login', (req, res) => {
  res.json({ token: 'mock-jwt-token', user: { id: 1, email: 'user@example.com' } })
})

app.post('/api/auth/register', (req, res) => {
  res.json({ token: 'mock-jwt-token', user: { id: 1, email: req.body.email } })
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

export default app
