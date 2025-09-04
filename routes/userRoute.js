import express from "express"
import { create, fetch } from "../controller/userController.js"

const route = express.Router();
route.post("/create",create);
route.get("/getAll",fetch);

export default route;