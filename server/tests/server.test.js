import { describe, it, expect } from 'vitest'
import request from 'supertest'
import app from './src/index.js'

describe('Server API', () => {
  it('returns products', async () => {
    const res = await request(app).get('/api/products')
    expect(res.status).toBe(200)
    expect(Array.isArray(res.body)).toBe(true)
  })

  it('returns orders', async () => {
    const res = await request(app).get('/api/orders')
    expect(res.status).toBe(200)
    expect(Array.isArray(res.body)).toBe(true)
  })

  it('handles login', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'test@test.com', password: 'password' })
    expect(res.status).toBe(200)
    expect(res.body.token).toBeDefined()
  })
})
