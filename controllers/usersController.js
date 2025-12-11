let users = [
  {
    id: 1,
    name: "daniel",
    email: "daniel@gmail.com",
  },
  {
    id: 2,
    name: "mary",
    email: "mary@gmail.com",
  },
];

export const getUsers = (req, res) => {
  res.json(users);
};

// get a single user
export const getUser = (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ message: "user not found" });
  }

  res.json(user);
};

// create a user
export const createUser = (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res
      .status(400)
      .json({ message: "your name and email are required" });
  }

  const emailExists = users.find((u) => u.email === email);

  if (emailExists) {
    return res.status(400).json({ message: "Email already exists" });
  }

  const newUser = {
    id: users.length + 1,
    name,
    email,
  };

  users.push(newUser);
  res.status(201).json(newUser);
};

// update user
export const updateUser = (req, res) => {
  const id = parseInt(req.params.id);
  const { name, email } = req.body;

  const user = users.find((u) => u.id === id);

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

  const emailExists = users.find((u) => u.email === email && u.id !== id);
  if (emailExists) {
    return res.status(400).json({ message: "Email already exists" });
  }

  if (name) user.name = name;
  if (email) user.email = email;

  res.json(user);
};

// delete user
export const deleteUser = (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ message: "user not found" });
  }

  users = users.filter((u) => u.id !== id);

  res.json({ message: "user deleted successfully", deletedUser: user });
};
