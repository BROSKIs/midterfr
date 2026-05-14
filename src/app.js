import express from 'express';
import { router } from './routers/events.router.js';

//configure Express.js app
const app = express();

//middleware
app.use(express.json());

//routers
app.use("/api/events", router);

export default app;