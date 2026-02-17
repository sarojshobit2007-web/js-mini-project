function changeColor(color) {
    document.body.style.background = color;
}

function randomColor() {
    let colors = ["#ff4757", "#1e90ff", "#2ed573", "#ffa502", "#ff6b81", "#5352ed"];
    let random = Math.floor(Math.random() * colors.length);
    document.body.style.background = colors[random];
} 