import db from "../models/index.js";
import bcrypt from "bcrypt";
const jwt = "jsonwebtoken";

const Users = db.users;
// Register user
export const register = async (req, res) => {
  const { name, username, password, role_id } = req.body;
    if (password !== confPassword)
        return res.status(400).json({
        msg: "password dan confirm password tidak cocok",
    });

}

export const LoginUsers = async (req, res) => {
  try {
    const user = await Users.findAll({
      where: {
        email: req.body.email,
      },
    });
    const match = await bcrypt.compare(req.body.password, user[0].password);
    if (!match) {
      return res.status(400).json({
        code: 400,
        status: false,
        msg: "Wrong Password",
      });
    }
    const userId = user[0].id;
    const name = user[0].name;
    const username = user[0].username;
    const role_id = user[0].role_id;
    const accessToken = jwt.sign(
      {
        userId,
        name,
        username,
        role_id,
      },
      process.env.ACCESS_TOKEN_SECRET,
      {
        expiresIn: "1d",
      }
    );

    const refreshToken = jwt.sign(
      {
        userId,
        name,
        username,
        role_id,
      },
      process.env.REFRESH_TOKEN_SECRET,
      {
        expiresIn: "1d",
      }
    );

    await Users.update(
      { refresh_token: refreshToken, access_token: accessToken },
      {
        where: {
          id: userId,
        },
      }
    );
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    });
    res.status(200).json({
      code: 200,
      msg: "Token Has Been Created",
      accessToken,
    });
  } catch (error) {
    res.status(404).json({
      code: 404,
      status: false,
      msg: "Email tidak ditemukan",
    });
  }
};