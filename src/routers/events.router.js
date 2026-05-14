import { Router } from "express";
import {getAllEvents, getEventById} from "../controllers/event.controler.js";

export const router = Router();

router.get("/", getAllEvents);
router.get("/:id", getEventById);