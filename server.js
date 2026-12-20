
const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

const lessons = {
  "natural selection": `
NATURAL SELECTION

Natural selection is the process where organisms with useful inherited characteristics are more likely to survive and reproduce.

KEY POINTS:
1. Individuals in a species have variations.
2. Some variations give survival advantages.
3. Organisms with advantages are more likely to reproduce.
4. Useful characteristics can become more common over generations.

EXAMPLE:
Some insects have colouring that helps them blend into their environment.

QUIZ:
1. What is natural selection?
2. What is variation?
3. Why can camouflage be useful?
4. What is an inherited characteristic?
5. How can useful characteristics become more common?
  `
};

app.post("/api/study", (req, res) => {
  const topic = (req.body.topic || "").toLowerCase().trim();
  const notes = req.body.notes || "";

  if (!topic && !notes) {
    return res.status(400).json({ error: "Enter a topic or notes." });
  }

  const answer = lessons[topic] ||
    (notes
      ? "YOUR STUDY NOTES\n\n" + notes +
        "\n\nKEY TASKS:\n1. Identify the main ideas.\n2. Explain each idea in your own words.\n3. Create flashcards.\n4. Test yourself."
      : "LUMEN FREE MODE\n\nNo prepared lesson exists for this topic yet. Try Natural selection or paste your own notes.");

  res.json({ answer });
});

app.listen(process.env.PORT || 3000);
