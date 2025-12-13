import User from "../models/user.js";

// let users = [
//   {
//     id: 1,
//     name: "daniel",
//     email: "daniel@gmail.com",
//   },
//   {
//     id: 2,
//     name: "mary",
//     email: "mary@gmail.com",
//   },
// ];

export const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "server error" });
  }
};

// get a single user
export const getUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "user not found" });

      res.json(user);
    }
  } catch (error) {
    res.status(400).json({ message: "invalid user id" });
  }
};

// create a user
export const createUser = async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "name and email are required" });
    }

    if (name.trim() === "" || email.trim() === "") {
      return res
        .status(400)
        .json({ message: "email and name cannot be empty" });
    }

    const emailExists = await User.findOne({ email });

    if (emailExists) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const user = await User.create({ name, email });

    res.status(201).json(user);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

// update user
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }

    if (name !== undefined && name.trim() === "") {
      return res.status(400).json({ message: "name cannot be empty" });
    }

    if (email !== undefined && email.trim() === "") {
      return res.status(400).json({ message: "email cannot be empty" });
    }

    if (email !== undefined && !email.includes("@")) {
      return res.status(400).json({ message: "invalid email format" });
    }

    const emailExists = await User.findOne({ email, _id: { $ne: id } });
    if (emailExists) {
      return res.status(400).json({ message: "Email already exists" });
    }

    if (name) user.name = name;
    if (email) user.email = email;

    await user.save();

    res.json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// delete user
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }

    res.json({ message: "user deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
