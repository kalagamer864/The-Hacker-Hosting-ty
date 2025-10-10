function createServer() {
    const serverList = document.getElementById('serverList');
    const serverName = prompt('Enter server name:');
    if(serverName) {
        const serverItem = document.createElement('div');
        serverItem.textContent = `Server: ${serverName} | Status: Online`;
        serverItem.style.padding = "10px";
        serverItem.style.border = "1px solid #ff0000";
        serverItem.style.marginTop = "10px";
        serverList.appendChild(serverItem);
    }
}