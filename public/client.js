const ws = new WebSocket("ws://localhost:3000");
const user = localStorage.getItem("user");

const chatBox = document.getElementById("chat-box");

ws.onopen = () => {
    ws.send(JSON.stringify({
        type: "join",
        username: user
    }));
};

ws.onmessage = (event) => {
    const data = JSON.parse(event.data);

    if (data.type === "message") {
        displayMessage(data);
    }
};

function send() {
    const receiver = document.getElementById("to").value;
    const text = document.getElementById("msg").value;

    if (!text || !receiver) return;

    ws.send(JSON.stringify({
        type: "message",
        sender: user,
        receiver: receiver,
        content: text
    }));

    document.getElementById("msg").value = "";
}

function displayMessage(data) {
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("message");

    if (data.sender === user) {
        msgDiv.classList.add("sent");
        msgDiv.innerHTML = `<div>${data.content}</div>`;
    } else {
        msgDiv.classList.add("received");
        msgDiv.innerHTML = `
            <div class="sender">${data.sender}</div>
            <div>${data.content}</div>
        `;
    }

    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}
