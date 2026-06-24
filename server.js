const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    status: "API Running",
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
  });
});

app.post("/bfhl", (req, res) => {
  try {
    const data = req.body.data || [];

    const odd_numbers = [];
    const even_numbers = [];
    const alphabets = [];
    const special_characters = [];

    let sum = 0;
    let allLetters = "";

    data.forEach((item) => {
      if (/^\d+$/.test(item)) {
       const num = Number(item);

        if (num % 2 === 0) even_numbers.push(item);
        else odd_numbers.push(item);

        sum += num;
      } else if (/^[a-zA-Z]+$/.test(item)) {
        alphabets.push(item.toUpperCase());

        allLetters += item;
      } else {
        special_characters.push(item);
      }
    });

    const reversed = allLetters.split("").reverse();

    let concat_string = "";

    reversed.forEach((ch, index) => {
      concat_string += index % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase();
    });

    res.status(200).json({
      is_success: true,

      user_id: "suraj_setia_13052004",

      email: "suraj2301.be23@chitkara.edu.in",

      roll_number: "2310992301",

      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,

      sum: sum.toString(),

      concat_string,
    });
  } catch (err) {
    res.status(500).json({
      is_success: false,
      error: err.message,
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
