import express from "express";
import Redis from "ioredis";

const app = express();
app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

//creates a unique key for each phone number to store the OTP
function otpKey(phoneNumber) {
  return `otp:${phoneNumber}`;
}

app.post("/otp", async (req, res) => {
  const { phoneNumber } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000).toString(); // Generate a 6-digit OTP
  await redis.set(otpKey(phoneNumber), otp, "EX", 30); // Store OTP with a TTL for 30sec
  res.json({ success: true, otp }); // In a real application, you would send the OTP via SMS instead of returning it in the response
});

app.post("/verify-otp", async (req, res) => {
  const { phoneNumber, otp } = req.body;
  const storedOtp = await redis.get(otpKey(phoneNumber));  

  if(!storedOtp) {
    return res.status(400).json({ success: false, message: "OTP expired or not found" });
  }

  if(storedOtp === otp) {
    await redis.del(otpKey(phoneNumber)); // Remove the OTP after successful verification
    res.json({ success: true, message: "OTP verified successfully" });
  } else {
    res.status(400).json({ success: false, message: "Invalid OTP" });
  }
});

app.get("/otp/:phoneNumber/TTL", async (req, res) => {
  const { phoneNumber } = req.params;
  const ttl = await redis.ttl(otpKey(phoneNumber));
  res.json({ ttl });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
