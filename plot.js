function plotAutomata() {
    
    pen.clearRect(0, 0, canvas.width, canvas.height);
    pen.fillStyle = "#FFFFF";
    for (let row = 0; row < global_rows; row++) {
        for (let col = 0; col < global_cols; col++) {
            pen.fillStyle = color[color_choice[cells[get(col, row)]]];
            pen.beginPath();
            pen.fillText(A[cells[get(col, row)]], Math.floor(col * pixel_width), Math.floor(row * text_height) + 20);
            pen.fill();
        }
    }
}
