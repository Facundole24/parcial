const express = require("express");
const app = express();

app.use(express.json());

const animales = [
    { id: 1, nombre: "Perro" },
    { id: 2, nombre: "Gato" },
    { id: 3, nombre: "Loro" },
    { id: 4, nombre: "Tortuga" },
    { id: 5, nombre: "Rata" }
];
app.get("/animales", (req, res) => {
    res.json(animales);
});
app.listen(3000, () => {
    console.log("API REST funcionando en http://localhost:3000");
});