
const express = require("express");
const OpenAI = require("openai");
require("dotenv").config();

const app = express();
app.use(express.json({ limit: "10mb" }));
app.use(express.static("public"));

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/api/study", async (req, res) => {
  try {
    const { topic, notes, style } = req.body;

    if (!topic && !notes) {
      return res.status(400).json({
        error: "Enter a topic or paste your notes."
      });
    }

    const prompt = `
You are LUMEN, a friendly and intelligent AI study tutor.

Topic: ${topic || "Based on the supplied notes"}
Study material: ${notes || "No notes supplied"}
Learning method: ${style || "Explain simply"}

Teach the student clearly at Cambridge Year 9 level.
Use simple explanations, examples and headings.
Then provide five practice questions with answers at the end.
Encourage understanding rather than memorisation.
`;

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: prompt
    });

    res.json({ answer: response.output_text });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "LUMEN could not generate your lesson. Check the server setup."
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`LUMEN is running on port ${PORT}`);
});
