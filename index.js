const express = require('express')
const app = express()
const port = 3000

app.get('/ola', (req, res) => {
  res.send('Ola!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
