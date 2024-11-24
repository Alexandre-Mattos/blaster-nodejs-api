import { createServer } from "http"

import { Application } from "./application"

const app = Application
  .build()
  .getServer()

const server = createServer(app)

const serverPort = process.env.SERVER_PORT || 3001

server.listen(serverPort, async () => {
  console.info(` === SERVER IS RUNNING ON PORT [${serverPort}] === `)
})
