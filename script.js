function sendMessage() {
    const input = document.getElementById("inputM");
    const chatContainer = document.getElementById("list");

    if (input.value.trim() !== "") {
        const newMessage = document.createElement("li");
        const newDiv = document.createElement("div");
        const text = document.createElement("p");
        const time = document.createElement("span");

        newMessage.id = "message";
        newDiv.classList = "message sent";
        text.textContent = input.value;
        const now = new Date();
        time.textContent = now.getHours() + ":" + now.getMinutes();
        time.classList = "time";


        newDiv.appendChild(text);
        newDiv.appendChild(time);
        newMessage.appendChild(newDiv);
        chatContainer.appendChild(newMessage);
        input.value = "";

        chatContainer.scrollTop = chatContainer.scrollHeight;
    }
}

document.getElementById("inputM").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        sendMessage();
    }
});

function clearList(){
    const chatContainer = document.getElementById("list").innerHTML = "";
}