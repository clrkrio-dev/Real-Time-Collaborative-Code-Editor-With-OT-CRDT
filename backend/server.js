const express = require('express')
const { getWorkspace, addMessage, addInvite } = require('./workspace')

const app = express()
const port = Number(process.env.PORT) || 3001

app.use(express.json())

app.get('/api/workspace', (_request, response) => {
  response.json(getWorkspace())
})

app.post('/api/messages', (request, response) => {
  const { who, text } = request.body || {}
  if (typeof text !== 'string' || !text.trim()) {
    return response.status(400).json({ error: 'Message text is required.' })
  }
  response.status(201).json(addMessage({ who: who || 'you', text: text.trim() }))
})

app.post('/api/invites', (request, response) => {
  const { email, role } = request.body || {}
  if (typeof email !== 'string' || !/^\S+@\S+\.\S+$/.test(email.trim())) {
    return response.status(400).json({ error: 'A valid email is required.' })
  }
  response.status(201).json(addInvite({ email: email.trim(), role: role || 'Editor' }))
})

app.get('/health', (_request, response) => {
  response.json({ status: 'ok' })
})

app.get('/', (_request, response) => {
  response.json({ name: 'Real-Time Collaborative Code Editor API' })
})

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`)
})
