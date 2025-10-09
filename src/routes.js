import { Router } from "express";
import SessionController from "./controllers/SessionController";
import HouseController from "./controllers/HouseController";
import DashboardController from "./controllers/DashboardController";
import ReserveController from "./controllers/ReserveController";
import multer from "multer";
import uploadConfig from "./config/upload";

const routes = new Router();
const upload = multer(uploadConfig);

routes.post("/session", SessionController.store);
routes.post("/house", upload.single("thumbnail"), HouseController.store);
routes.get("/house", HouseController.index);
routes.put(
  "/house/:house_id",
  upload.single("thumbnail"),
  HouseController.update
);
routes.delete("/house", HouseController.destroy);
routes.get("/dashboard", DashboardController.show);
routes.post("/houses/:house_id/reserve", ReserveController.store);
routes.get("/reserve", ReserveController.index);
routes.delete("/reserve", ReserveController.destroy);

export default routes;
