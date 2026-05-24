import { createServer, IncomingMessage, Server } from "http";
import { json } from "stream/consumers";
import { routeHandler } from "./routes/route";
import config from "./config";

const server: Server = createServer((req: IncomingMessage, res) => {
  routeHandler(req, res);
});

server.listen(config.port, () => {
  console.log(`Serer is running on the Port ${config.port}`);
});
