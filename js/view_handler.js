function changeView() {
    view = view === 'feet' ? 'upperbody' : 'feet';
    toggleKuri();
    toggleStocks();
    toggleButtons();
};

function toggleKuri() {
    upperContainer.visible = !upperContainer.visible;
    leftFoot.visible = !leftFoot.visible;
    rightFoot.visible = !rightFoot.visible;

    upperbodyContainer.visible = !upperbodyContainer.visible;
}

function toggleStocks() {
    stocks.visible = !stocks.visible;

    if ((!stockTiesLeft.visible || !stockTiesRight.visible) && toetied) {
        stockTiesLeft.visible = true;
        stockTiesRight.visible = true;
    } else {
        stockTiesLeft.visible = false;
        stockTiesRight.visible = false;
    }
}

function toggleButtons() {
    if (view === 'upperbody') {
        toggleButtonUse('.toetieButton, .oilButton', false);
    } else {
        toggleButtonUse('.toetieButton, .oilButton', true);
    }
}