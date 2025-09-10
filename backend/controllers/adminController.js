import User from "../models/userModel.js";
import bcrypt from "bcrypt";

//get all admins
export const fetchAllAdmins = async (req, res, next) => {
  try {
    const allAdmins = await User.find({ isAdmin: true });
    if (!allAdmins || allAdmins === 0) {
      res.statusCode = 404;
      throw new Error("Admins not found.");
    }

    res.status(200).json({
      message: "ALl Admin fetched.",
      admins: allAdmins,
    });
  } catch (error) {
    next(error);
  }
};

//add new admin

export const newAdmin = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      res.statusCode = 400;
      throw new Error("All fields are required");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newAdmin = await User.create({
      name,
      email,
      password: hashedPassword,
      isAdmin: true,
    });
    res.status(201).json({
      message: "new Admin created.",
      admin: newAdmin,
    });
  } catch (error) {
    next(error);
  }
};

export const updateAdmin = async (req, res, next) => {
  const { id } = req.params;
  const { email, name } = req.body;
  try {
    const updateAdmin = await User.findByIdAndUpdate(
      id,
      {
        name,
        email,
        isAdmin: true,
      },
      { new: true }
    );

    res.status(201).json({
      message: " Admin Updated.",
      admin: updateAdmin,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteAdmin = async (req, res, next) => {
  const { id } = req.params;
  try {
    const admin = await User.findByIdAndDelete(id);
    if (!admin) {
      res.statusCode = 404;
      throw new Error("Admin not found");
    }
    res.status(200).json({
      message: " Admin deleted.",
      admin: admin,
    });
  } catch (error) {
    next(error);
  }
};
