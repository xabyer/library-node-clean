import { Router } from "express";
import { container } from "../../../main";


const router = Router();

router.post("/", (req, res) => container.bookController.create(req, res));
router.get("/author/:authorId", (req, res) => container.bookController.listByAuthor(req, res));
router.get("/", (req, res) => container.bookController.listBooks(req, res));

export default router;