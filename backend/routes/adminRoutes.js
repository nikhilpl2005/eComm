import express from "express";
import {
  deleteAdmin,
  fetchAllAdmins,
  newAdmin,
  updateAdmin,
} from "../controllers/adminController";

const adminRouter = express.Router();

adminRouter.get("/admin-list", fetchAllAdmins);
adminRouter.post("/admin-list/create", newAdmin);
adminRouter.put("/admin-list/update/:id", updateAdmin);
adminRouter.delete("/admin-list/delete/:id", deleteAdmin);

export default adminRouter;
