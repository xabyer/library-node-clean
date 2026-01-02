import { Router } from "express";
import authorRoutes from "../presentation/http/routes/author.routes";
import bookRoutes from "../presentation/http/routes/book.routes";

const router = Router();

router.use("/authors", authorRoutes);
router.use("/books", bookRoutes);

export default router;