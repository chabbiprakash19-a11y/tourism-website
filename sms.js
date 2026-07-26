const express = require("express");
const cors = require("cors");
const twilio = require("twilio");

const app = express();

app.use(cors());
app.use(express.json());

const ACCOUNT_SID = "YOUR_ACCOUNT_SID";
const AUTH_TOKEN = "YOUR_AUTH_TOKEN";

const client = twilio(ACCOUNT_SID, AUTH_TOKEN);

app.post("/login-notification", async (req, res) => {
  const { email } = req.body;

  try {
    await client.messages.create({
      body: `New Login: ${email}`,
      from: "+1 329 208 3016",
      to: "7619604057"
    });

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 3000");
});