const colors = ["red", "green", "blue"];
let colorIndex = 0;
console.log(colors[0]);
console.log(colors[1]);


document.querySelector('.balloon').addEventListener('click', (e) => {
    const self = e.currentTarget;
    const rect = self.getBoundingClientRect();

    let newWidth = rect.width + 10;
    let newHeight = rect.height + 10;

    colorIndex = (colorIndex + 1) % colors.length;
    self.style.backgroundColor = colors[colorIndex];

    if (newWidth >= 420) {
        self.style.width = "";
        self.style.height = "";
        return;
    }

    self.style.width = `${newWidth}px`;
    self.style.height = `${newHeight}px`;
})