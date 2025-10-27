import express from "express"
import cors from "cors"
import bodyParser from "body-parser"
import dotenv from "dotenv"
import emailjs from "@emailjs/nodejs"

dotenv.config()

const app = express()
app.use(cors())
app.use(bodyParser.json())

app.get("/", (req, res) => {
  res.send("EmailJS verification backend is running ✅")
})

app.post("/send-verification", async (req, res) => {
  const { user_email, verification_code } = req.body

  if (!user_email || !verification_code) {
    return res.status(400).json({ error: "Missing required fields" })
  }

  try {
    // Add optional expiration time (e.g. 15 mins from now)
    const expiryTime = new Date(Date.now() + 15 * 60000).toLocaleTimeString()

    const result = await emailjs.send(
      process.env.SERVICE_ID,
      process.env.TEMPLATE_ID,
      {
        email: user_email,       // ✅ matches {{email}} in your template
        passcode: verification_code, // ✅ matches {{passcode}}
        time: expiryTime,        // ✅ matches {{time}}
      },
      {
        publicKey: process.env.PUBLIC_KEY,
        privateKey: process.env.PRIVATE_KEY,
      }
    )

    console.log("✅ Email sent successfully:", result)
    res.json({ success: true, message: "Verification email sent!" })
  } catch (error) {
    console.error("❌ Email send error:", error)
    res.status(500).json({
      success: false,
      message: "Failed to send verification email",
      error: error.message,
    })
  }
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`))
