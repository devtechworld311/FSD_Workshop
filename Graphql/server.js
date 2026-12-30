import express from "express";
import { buildSchema } from "graphql";
import { createHandler } from "graphql-http/lib/use/express";

const app = express();

const users = [
    { id: 1, name: "Dev Chaudhary", rollNo: "427" },
    { id: 2, name: "Ankit", rollNo: "254" },
    { id: 4, name: "Anshika", rollNo: "256" },
    { id: 5, name: "Anup Patel", rollNo: "257" },
];

const schema = buildSchema(`
    type User {
        id: Int
        rollNo: String
        name: String
    }

    type Query {
        users: [User]
        user(id: Int!): User
    }

    type Mutation {
        createUser(name: String!, rollNo: String!): User
    }
`);

const rootValue = {
    users: () => users,

    user: ({ id }) => users.find(user => user.id === id),

    createUser: ({ name, rollNo }) => {
        const newUser = {
            id: Math.max(...users.map(user => user.id)) + 1,
            name,
            rollNo
        };

        users.push(newUser);
        return newUser;
    }
};

app.use("/graphql", createHandler({ schema, rootValue }));

app.listen(9000, () => {
    console.log("Server is running on http://localhost:9000/graphql");
});