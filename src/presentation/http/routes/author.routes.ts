import { Router } from "express";
import { container } from "../../../main";


const router = Router();

router.post("/", (req, res) => container.authorController.create(req, res));
router.get("/", (req, res) => container.authorController.list(req, res));
router.get("/:id", (req, res) => container.authorController.getById(req, res));

export default router;