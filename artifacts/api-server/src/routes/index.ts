import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import productsRouter from "./products";
import servicesRouter from "./services";
import ordersRouter from "./orders";
import clientsRouter from "./clients";
import dashboardRouter from "./dashboard";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(productsRouter);
router.use(servicesRouter);
router.use(ordersRouter);
router.use(clientsRouter);
router.use(dashboardRouter);

export default router;
