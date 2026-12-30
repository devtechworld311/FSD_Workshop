import http from "node:http";

const userdata = [
    {
        id: 1,
        name: "cm",
        email: "c.m@abes.ac.in"
    }
];

const server = http.createServer((req, res) => {

    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;
    const method = req.method;

    res.setHeader("Content-Type", "application/json");

    // GET welcome message
    if (pathname === "/msg" && method === "GET") {
        return res.end(JSON.stringify({
            message: "Welcome message from server"
        }));
    }

    // GET system information
    else if (pathname === "/sys" && method === "GET") {
        return res.end(JSON.stringify({
            message: "System information"
        }));
    }

    // GET all users
    else if (pathname === "/data" && method === "GET") {
        res.statusCode = 200;
        return res.end(JSON.stringify(userdata));
    }

    // POST create new user
    else if (pathname === "/create" && method === "POST") {
        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                const newdata = JSON.parse(body);

                if (!newdata.id || !newdata.name || !newdata.email) {
                    res.statusCode = 400;
                    return res.end(JSON.stringify({
                        message: "ID, name and email are required"
                    }));
                }

                const newUser = {
                    id: newdata.id,
                    name: newdata.name,
                    email: newdata.email
                };

                userdata.push(newUser);

                res.statusCode = 201;
                res.end(JSON.stringify({
                    message: "User created successfully",
                    user: newUser
                }));

            } catch (error) {
                res.statusCode = 400;
                res.end(JSON.stringify({
                    message: "Invalid JSON data"
                }));
            }
        });

        return;
    }

    // GET user by ID
    else if (pathname.startsWith("/users/") && method === "GET") {
        const id = pathname.split("/")[2];

        const user = userdata.find((u) => u.id == id);

        if (!user) {
            res.statusCode = 404;
            return res.end(JSON.stringify({
                message: "User not found"
            }));
        }

        return res.end(JSON.stringify(user));
    }

    // PUT update user email
    else if (pathname.startsWith("/users/") && method === "PUT") {
        const id = pathname.split("/")[2];

        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                const updatedData = JSON.parse(body);

                const user = userdata.find((u) => u.id == id);

                if (!user) {
                    res.statusCode = 404;
                    return res.end(JSON.stringify({
                        message: "User not found"
                    }));
                }

                if (!updatedData.email) {
                    res.statusCode = 400;
                    return res.end(JSON.stringify({
                        message: "Email is required"
                    }));
                }

                user.email = updatedData.email;

                res.statusCode = 200;
                res.end(JSON.stringify({
                    message: "Email updated successfully",
                    user
                }));

            } catch (error) {
                res.statusCode = 400;
                res.end(JSON.stringify({
                    message: "Invalid JSON data"
                }));
            }
        });

        return;
    }

    // DELETE user
    else if (pathname.startsWith("/delete/") && method === "DELETE") {
        const id = pathname.split("/")[2];

        const idx = userdata.findIndex((u) => u.id == id);

        if (idx === -1) {
            res.statusCode = 404;
            return res.end(JSON.stringify({
                message: "User not found"
            }));
        }

        userdata.splice(idx, 1);

        res.statusCode = 200;
        return res.end(JSON.stringify({
            message: "User deleted successfully"
        }));
    }

    // Invalid route
    else {
        res.statusCode = 404;
        return res.end(JSON.stringify({
            message: "Route not found"
        }));
    }
});

server.listen(4000, () => {
    console.log("Server is running on port 4000");
});