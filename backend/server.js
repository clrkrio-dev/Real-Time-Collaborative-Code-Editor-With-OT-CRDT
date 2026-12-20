const express = require('express')

const app = express()
const port = Number(process.env.PORT) || 3001

app.use(express.json())

app.get('/health', (_request, response) => {
  response.json({ status: 'ok' })
})

app.get('/', (_request, response) => {
  response.json({ name: 'Real-Time Collaborative Code Editor API' })
})

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`)
})
