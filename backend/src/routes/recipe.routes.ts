import express from "express";
import {mock_rezepte} from "../data/mock_rezepte";

const router = express.Router();

router.get("/", (req, res) => {
    res.send(mock_rezepte);
})

router.post("/", (req, res) => {
    const newRecipe = req.body;
    mock_rezepte.push(newRecipe);
    res.send(201).json(newRecipe);
})



router.delete("/:id", (req, res) => {
    const index = mock_rezepte.findIndex((i) => i.id === req.params.id);

    if (index === -1) return res.status(404).send("Not found");

    mock_rezepte.splice(index, 1);
    res.send("Deleted");
});

export default router