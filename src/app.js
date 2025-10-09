import "dotenv/config";
import express from "express";
import routes from "./routes";
import mongoose from "mongoose";
import cors from "cors";
import path from "path";

class App {
  constructor() {
    this.server = express();
    mongoose
      .connect(process.env.MONGO_URI)
      .then(() => console.log("✅ Conectado ao MongoDB"))
      .catch((err) => console.error("❌ Erro ao conectar:", err));

    this.middlewares();
    this.routes();
  }
  middlewares() {
    this.server.use(cors());
    this.server.use(
      "/files",
      express.static(path.resolve(__dirname, "..", "uploads"))
    );

    this.server.use(express.json());
  }
  routes() {
    this.server.use(routes);
  }
}
export default new App().server;
