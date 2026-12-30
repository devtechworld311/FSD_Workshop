import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

const userdata = [
    {
        id: 1,
        name: "cm",
        email: "c.m@abes.ac.in"
    }
];

// GET welcome message
app.get("/msg", (req, res) => {
    res.status(200).json({
        message: "Welcome user"
    });
});

// GET all users
app.get("/user", (req, res) => {
    res.status(200).json({
        message: "Data received",
        userdata
    });
});

// GET user by ID
app.get("/user/:id", (req, res) => {
    const id = Number(req.params.id);

    const user = userdata.find((u) => u.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.status(200).json(user);
});

// POST create user
app.post("/create", (req, res) => {
    try {
        const { id, name, email } = req.body;

        if (!id || !name || !email) {
            return res.status(400).json({
                message: "ID, name and email are required"
            });
        }

        const existingUser = userdata.find((u) => u.id === Number(id));

        if (existingUser) {
            return res.status(409).json({
                message: "User ID already exists"
            });
        }

        const newuser = {
            id: Number(id),
            name,
            email
        };

        userdata.push(newuser);

        res.status(201).json({
            message: "User created successfully",
            newuser
        });

    } catch (err) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
});

// PUT update user
app.put("/edit/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = userdata.findIndex((u) => u.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: "Name and email are required"
        });
    }

    userdata[index] = {
        id,
        name,
        email
    };

    res.status(200).json({
        message: "User updated successfully",
        user: userdata[index]
    });
});

// DELETE user
app.delete("/delete/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = userdata.findIndex((u) => u.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    userdata.splice(index, 1);

    res.status(200).json({
        message: "User deleted successfully"
    });
});

// Invalid route
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

app.listen(4010, () => {
    console.log("Server is running on port 4010");
});