let users = [
  { id: 0, name: "John Doe", email: "john@example.com" },
  { id: 1, name: "Jane Smith", email: "jane@example.com" },
  { id: 2, name: "Julli", email: "julli@example.com" },
];

// get users
const getUsers = (req, res) => {
  try {
    return res.status(200).json(users);
  } catch (error) {
    return res.status(500).json({ message: "Error occured", error });
  }
};

// getuserbyid
const getUserById = (req, res) => {
  try {
    const { id } = req.params;
    const user = users.find((obj) => obj.id === parseInt(id));
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({ message: "Error occured", error });
  }
};

// addusers
const addUsers = (req, res) => {
  try {
    const { name, email } = req.body;
    const newusers = {
      id: users.length,
      name,
      email,
    };
    users.push(newusers);

    return res.json({ message: "User added successfully", users });
  } catch (error) {
    return res.status(500).json({ message: "Error occured", error });
  }
};

// updateusersbyid
const updateUserById = (req, res) => {
  try {
    const { name, email } = req.body;
    const { id } = req.params;
    let user = users.find((obj) => obj.id === parseInt(id));

    if (!user) {
      return res
        .status(404)
        .json({ message: `User with this id ${id} not exist` });
    }

    user.name = name;
    user.email = email;

    return res.json({ message: "User updated successfully", user });
  } catch (error) {
    return res.status(500).json({ message: "Error occured", error });
  }
};

// deleteuserbyid
const deleteUserById = (req, res) => {
  try {
    const { id } = req.params;
    const index = users.findIndex((obj) => obj.id === parseInt(id));

    if (index === -1) {
      res.json({ message: `User with this id ${id} not exist` });
    }
    users.splice(index, 1);
    return res
      .status(200)
      .json({ message: "User deleted successfully", users });
  } catch (error) {
    return res.status(500).json({ message: "Error occured", error });
  }
};

export { getUsers, getUserById, addUsers, updateUserById, deleteUserById };
