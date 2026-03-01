// src/utils/emailService.js
import emailjs from "emailjs-com";

// ── Hardcoded directly to avoid .env issues ───────────────────────────────────
const SERVICE_ID  = "service_fdkqdsc";
const TEMPLATE_ID = "template_o2n49m9";
const PUBLIC_KEY  = "e-DgjMZW0TNBFTgdl";

export const sendAlertEmail = async ({
  toEmail,
  coinName,
  coinSymbol,
  condition,
  targetPrice,
  currentPrice,
  userName = "Trader",
}) => {
  console.group("📧 EmailJS Debug");
  console.log("SERVICE_ID  →", SERVICE_ID);
  console.log("TEMPLATE_ID →", TEMPLATE_ID);
  console.log("PUBLIC_KEY  →", PUBLIC_KEY);

  const templateParams = {
    to_email:      toEmail,
    coin_name:     coinName,
    coin_symbol:   coinSymbol,
    condition:     condition,
    target_price:  `$${parseFloat(targetPrice).toLocaleString()}`,
    current_price: `$${parseFloat(currentPrice).toLocaleString()}`,
    user_name:     userName,
  };

  console.log("📨 Template params:", templateParams);

  try {
    // Initialize emailjs first
    emailjs.init(PUBLIC_KEY);

    const response = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      templateParams
    );

    console.log("✅ Email sent! Status:", response.status, response.text);
    console.groupEnd();
    return { success: true };

  } catch (err) {
    console.error("❌ EmailJS failed:", err.status, err.text, err);
    console.groupEnd();
    return { success: false, message: err.text || JSON.stringify(err) };
  }
};