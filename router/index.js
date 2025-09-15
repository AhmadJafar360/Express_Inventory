import express from "express";
import { LoginAdmin, LoginOperator } from "../controllers/handlerUsers.js";

const router = express.Router();

router.post("/loginadmin", LoginAdmin);
router.post("/loginoperator", LoginOperator);