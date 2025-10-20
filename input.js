function getMousePosition(canvas, event) {
    let rect = canvas.getBoundingClientRect();
    let x = event.clientX - rect.left;
    let y = event.clientY - rect.top;
    console.log("x = " + x + " y = " + y);
    target_col = Math.floor(x / pixel_width);
    target_row = Math.floor(y / pixel_height);
    console.log("row = " + target_row + "     target_col = " + target_col);
    if (target_row == 0) {
        cells[get(target_col, target_row)]++;
        if (cells[get(target_col, target_row)] >= states)
            cells[get(target_col, target_row)] = 0;
        calculatePartialAutomata(target_row);
        plotAutomata();
        seed_string = "";
        for (let col = 0; col < global_cols; col++) {
            seed_string += cells[get(col, 0)].toString();
        }
        setSeed();
    }
}

function setRule() {
    (document.getElementById("rule")).value = filter_string(filter);
}
function setSeed() {
    (document.getElementById("seed")).value = seed_string;
}
function reset() {
    if (!mountain_mode)
        calculateAutomata();
        update_text_data();
        plotAutomata();
}
function newFilter() {
    seedFilter();
    calculateAutomata();
    plotAutomata();
    setRule();
}
function changeZeroColor() {
    color_choice[0]++;
    if (color_choice[0] > color_choices - 1 ) color_choice[0] = 0;
    plotAutomata();
}
function changeOneColor() {
    color_choice[1]++;
    if (color_choice[1] > color_choices - 1 ) color_choice[1] = 0;
    plotAutomata();
}
