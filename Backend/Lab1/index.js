import { EventEmitter } from "node:events";

const task = new EventEmitter();

// Greeting event
task.on("greet", (name) => {
    console.log(`Hello, ${name}! Welcome to the session.`);
});

// Exit event
task.on("exit", (reason) => {
    console.log(`Session ending. Reason: ${reason}`);
});

// Class information event
task.on("classInfo", (teacher) => {
    console.log(`Class started by ${teacher}.`);
});

// Course start event
task.on("start", (course) => {
    console.log(`${course} started successfully.`);
});

// Emit events
task.emit("greet", "Students");
task.emit("classInfo", "Chandrahas Mishra");
task.emit("start", "DSA");
task.emit("exit", "Class completed");