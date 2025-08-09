import {server} from "hono/node-server";
import app from "./handlers/api-data-gateway";

const server = new Server();
server.route(app);
server.listen(3000);