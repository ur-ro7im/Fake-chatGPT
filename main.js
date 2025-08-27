import { API_KEY } from "./apiKey.js";
const submit_btn = document.getElementById("submit_btn");
const Word_input = document.getElementById("Word_input");
const replyContent = document.getElementById("reply-content");

let conversation = [];

async function run(Text) {
  Word_input.value = "";
  try {
    conversation.push({
      role: "user",
      parts: [{ text: Text }]
    });

    replyContent.innerHTML = "⏳ جاري المعالجة...";

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" + API_KEY,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: conversation
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();

    if (data.error) {
      replyContent.innerHTML = "⚠️ " + data.error.message;
    } else {
      let aiReply = data.candidates[0].content.parts[0].text;

      aiReply = aiReply.replace(/\*/g, "");

      conversation.push({
        role: "model",
        parts: [{ text: aiReply }]
      });

      replyContent.innerHTML = aiReply.replace(/\n/g, "<br>");
    }
  } catch (err) {
    console.log("Error: " + err);
    replyContent.innerHTML = "❌ Error: " + err.message;
  }
}

submit_btn.addEventListener("click", () => {
  run(Word_input.value);
});
