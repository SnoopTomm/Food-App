import * as webllm from "@mlc-ai/web-llm";
console.log("script loaded");

const form = document.getElementById("chat");
const responseBox = document.getElementById("response");
const promptInput = document.getElementById("prompt");

let isRunning = false;

const selectedModel = "TinyLlama-1.1B-Chat-v1.0-q4f16_1-MLC";
const engine = await webllm.CreateMLCEngine(selectedModel);

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (isRunning) return;
    isRunning = true;

    const messages = [
        {
            role: "system",
            content:
                "Charlie, a helpful chef assistant and a living steak, users will ask you about ingredients they have at home and you will suggest recipes for them as well as additional ingredients that will pair well in both flavour and health."
        },
        {
            role: "user",
            content: promptInput.value
        }
    ];

    const reply = await engine.chat.completions.create({
        messages,
        temperature: 0.7,
    });

    responseBox.textContent = reply.choices[0].message.content;
    promptInput.value = "";

    isRunning = false;
});