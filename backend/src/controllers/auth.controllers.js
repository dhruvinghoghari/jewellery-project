const authModel = require("../models/auth");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

async function Register(req, res) {
  const { username, email, password,role} = req.body;

  const isRegisterAlreadyExists = await authModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isRegisterAlreadyExists) {
    return res.status(400).json({
      message: "user Already  exists",
    });
  }

  const hashpassword = await bcrypt.hash(password, 10);

  const user = await authModel.create({
    username,
    email,
    password: hashpassword,
    role ,
  });

  const token = jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
    },
  );

  res.cookie("token", token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000
  });
  res.status(200).json({
    message: "user loggin successfully",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
    },
  });
}

async function Login(req, res) {
  const { username, email,password } = req.body;

  const user = await authModel.findOne({
    $or: [{ username }, { email }],
  });

  if (!user) {
    return res.status(401).json({
      message: "invalid user",
    });
  }

  const ispasswordMatch = await bcrypt.compare(password, user.password);

  if (!ispasswordMatch) {
    return res.status(401).json({
      message: "invalid password",
    });
  }
    {/*admin ma all user ma last login batava and all user ksarvanu hoy tyare lakahavanu */}
 if (user.status === "inactive") {
  return res.status(403).json({
    message: "Your account is inactive.",
  });
};

  const token = jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
    },
  );

  res.cookie("token", token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000
  });
  res.status(200).json({
    message: "user loggin successfully",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
    },
  });
}

async function Logout(req, res) {
   // Active user no last login update karo
await authModel.findByIdAndUpdate(req.user.id, {
    lastLogin: new Date(),
  });

  res.clearCookie("token", {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });

  res.status(200).json({
    message: "user logout successfully",
  });
}

// {/*cuurent user  */} aa login tyar pehla 

// async function  CurrentUser(req,res) {
//   const user = await authModel.findById(req.user.id).select("-password");

//   res.status(200).json({
//     user:{
//       id:user._id,
//       username:user.username,
//       email:user.email,
//       role:user.role,
//     }
//   })
// }



// have profiles cureent user change karvanu 


async function CurrentUser(req, res) {
  try {
    const user = await authModel
      .findById(req.user.id)
      .select("-password -__v");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user: user.toObject(),
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}




module.exports = { Register, Login,Logout, CurrentUser };
