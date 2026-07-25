const chatBox = document.getElementById("chat-box");

async function askAI() {

    const question = document.getElementById("question").value;

    if (question === "") return;

    chatBox.innerHTML += `
        <p><b>You:</b> ${question}</p>
    `;

    document.getElementById("question").value = "";

    // Loading message
    chatBox.innerHTML += `
        <p id="loading"><b>AI:</b> Thinking...</p>
    `;

    const response = await fetch(
        `http://127.0.0.1:8000/ask?question=${encodeURIComponent(question)}`
    );

    const data = await response.json();

    document.getElementById("loading").remove();

    const formatted = data.answer
        .replace(/\n/g, "<br>")
        .replace(/\*\*/g, "")
        .replace(/###/g, "");

    chatBox.innerHTML += `
        <p><b>AI:</b><br>${formatted}</p>
    `;

    chatBox.scrollTop = chatBox.scrollHeight;
}