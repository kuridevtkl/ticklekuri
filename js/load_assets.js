function loadAssets(game) {
    loadBase(game);
    loadIdle(game);
    loadBlinking(game);

    loadLaughing(game);
    loadTeasing(game);
    loadBreathing(game);
    loadTalking(game);

    loadStatic(game);
    loadFeet(game);
}

function loadBase(game) {
    game.load.image('kuri_base', 'assets/kuri/base/kuri_base.png');
    game.load.image('kuri_nose', 'assets/kuri/base/kuri_nose.png');
    game.load.spritesheet('kuri_move', 'assets/kuri/base/kuri_move.png', {frameWidth: 490, frameHeight: 760});
    game.load.spritesheet('kuri_nose_move', 'assets/kuri/base/kuri_nose_move.png', {frameWidth: 200, frameHeight: 175});
}

function loadStatic(game) {
    game.load.image('textbox', 'assets/static/textbox.png');
    game.load.image('stocks', 'assets/static/stocks.png');
    game.load.image('textboxtriangle', 'assets/static/triangle.png');
}

function loadFeet(game) {
    game.load.spritesheet('leftFoot', 'assets/feet/leftFoot.png', {frameWidth: 154, frameHeight: 285});
    game.load.spritesheet('rightFoot', 'assets/feet/rightFoot.png', {frameWidth: 155, frameHeight: 285});
    game.load.spritesheet('leftFootTied', 'assets/feet/leftFootTied.png', {frameWidth: 155, frameHeight: 285});
    game.load.spritesheet('rightFootTied', 'assets/feet/rightFootTied.png', {frameWidth: 155, frameHeight: 285});
    game.load.image('stockTiesLeft', 'assets/feet/stockTiesLeft.png');
    game.load.image('stockTiesRight', 'assets/feet/stockTiesRight.png');

    game.load.spritesheet('rightFootOiled', 'assets/feet/rightFootOiled.png', {frameWidth: 155, frameHeight: 285});
    game.load.spritesheet('rightFootTiedOiled', 'assets/feet/rightFootTiedOiled.png', {frameWidth: 155, frameHeight: 285});
    game.load.spritesheet('leftFootOiled', 'assets/feet/leftFootOiled.png', {frameWidth: 155, frameHeight: 285});
    game.load.spritesheet('leftFootTiedOiled', 'assets/feet/leftFootTiedOiled.png', {frameWidth: 155, frameHeight: 285});
}

function loadIdle(game) {
    game.load.image('idle1_eyes', 'assets/kuri/idle/idle1_eyes.png');
    game.load.image('idle1c_eyes', 'assets/kuri/idle/idle1c_eyes.png');
    game.load.image('idle2_eyes', 'assets/kuri/idle/idle2_eyes.png');
    game.load.image('idle3_eyes', 'assets/kuri/idle/idle3_eyes.png');
    game.load.image('idle4_eyes', 'assets/kuri/idle/idle4_eyes.png');

    game.load.image('idle1_mouth', 'assets/kuri/idle/idle1_mouth.png');
    game.load.image('idle1c_mouth', 'assets/kuri/idle/idle1c_mouth.png');
}   

function loadBlinking(game) {
    game.load.spritesheet('blink1', 'assets/kuri/blink/blink1.png', {frameWidth: 200, frameHeight: 175});
    game.load.spritesheet('blink1c', 'assets/kuri/blink/blink1c.png', {frameWidth: 200, frameHeight: 175});
    game.load.spritesheet('blink2', 'assets/kuri/blink/blink2.png', {frameWidth: 200, frameHeight: 175});
    game.load.spritesheet('blink3', 'assets/kuri/blink/blink3.png', {frameWidth: 200, frameHeight: 175});
    game.load.spritesheet('blink4', 'assets/kuri/blink/blink4.png', {frameWidth: 200, frameHeight: 175});
}

function loadLaughing(game) {
    game.load.spritesheet('laugh1_eyes', 'assets/kuri/laugh/laugh1_eyes.png', {frameWidth: 200, frameHeight: 175});
    game.load.spritesheet('laugh1_mouth', 'assets/kuri/laugh/laugh1_mouth.png', {frameWidth: 200, frameHeight: 175});

    game.load.spritesheet('laugh2_eyes', 'assets/kuri/laugh/laugh2_eyes.png', {frameWidth: 200, frameHeight: 175});
    game.load.spritesheet('laugh2_mouth', 'assets/kuri/laugh/laugh2_mouth.png', {frameWidth: 200, frameHeight: 175});

    game.load.spritesheet('laugh3_eyes', 'assets/kuri/laugh/laugh3_eyes.png', {frameWidth: 200, frameHeight: 175});
    game.load.spritesheet('laugh3_mouth', 'assets/kuri/laugh/laugh3_mouth.png', {frameWidth: 200, frameHeight: 175});

    game.load.spritesheet('laugh4_eyes', 'assets/kuri/laugh/laugh4_eyes.png', {frameWidth: 200, frameHeight: 175});
    game.load.spritesheet('laugh4_mouth', 'assets/kuri/laugh/laugh4_mouth.png', {frameWidth: 200, frameHeight: 175});
}

function loadTeasing(game) {
    game.load.image('tease1_eyes', 'assets/kuri/tease/tease1_eyes.png');
    game.load.image('tease1_mouth', 'assets/kuri/tease/tease1_mouth.png');

    game.load.image('tease1c_eyes', 'assets/kuri/tease/tease1c_eyes.png');
    game.load.image('tease1c_mouth', 'assets/kuri/tease/tease1c_mouth.png');

    game.load.image('tease2_eyes', 'assets/kuri/tease/tease2_eyes.png');
    game.load.image('tease2_mouth', 'assets/kuri/tease/tease2_mouth.png');

    game.load.image('tease3_eyes', 'assets/kuri/tease/tease3_eyes.png');
    game.load.image('tease3_mouth', 'assets/kuri/tease/tease3_mouth.png');

    game.load.image('tease4_eyes', 'assets/kuri/tease/tease4_eyes.png');
    game.load.image('tease4_mouth', 'assets/kuri/tease/tease4_mouth.png');
}

function loadTalking(game) {
    game.load.spritesheet('talking1_mouth', 'assets/kuri/speech/talking1_mouth.png', {frameWidth: 200, frameHeight: 175});
    game.load.spritesheet('talking2_mouth', 'assets/kuri/speech/talking2_mouth.png', {frameWidth: 200, frameHeight: 175});
    game.load.spritesheet('talking3_mouth', 'assets/kuri/speech/talking3_mouth.png', {frameWidth: 200, frameHeight: 175});
    game.load.spritesheet('talking4_mouth', 'assets/kuri/speech/talking4_mouth.png', {frameWidth: 200, frameHeight: 175});

    game.load.image('talking1-1_eyes', 'assets/kuri/speech/talking1-1_eyes.png');
    game.load.image('talking1-2_eyes', 'assets/kuri/speech/talking1-2_eyes.png');
    game.load.image('talking1-3_eyes', 'assets/kuri/speech/talking1-3_eyes.png');

    game.load.image('talking1c-1_eyes', 'assets/kuri/speech/talking1c-1_eyes.png');
    game.load.image('talking1c-2_eyes', 'assets/kuri/speech/talking1c-2_eyes.png');
    game.load.image('talking1c-3_eyes', 'assets/kuri/speech/talking1c-3_eyes.png');

    game.load.image('talking2-1_eyes', 'assets/kuri/speech/talking2-1_eyes.png');
    game.load.image('talking2-2_eyes', 'assets/kuri/speech/talking2-2_eyes.png');
    game.load.image('talking2-3_eyes', 'assets/kuri/speech/talking2-3_eyes.png');

    game.load.image('talking3-1_eyes', 'assets/kuri/speech/talking3-1_eyes.png');
    game.load.image('talking3-2_eyes', 'assets/kuri/speech/talking3-2_eyes.png');
    game.load.image('talking3-3_eyes', 'assets/kuri/speech/talking3-3_eyes.png');

    game.load.image('talking4-1_eyes', 'assets/kuri/speech/talking4-1_eyes.png');
    game.load.image('talking4-2_eyes', 'assets/kuri/speech/talking4-2_eyes.png');
    game.load.image('talking4-3_eyes', 'assets/kuri/speech/talking4-3_eyes.png');
}

function loadBreathing(game) {
    game.load.spritesheet('tired1_eyes', 'assets/kuri/breathe/tired1_eyes.png', {frameWidth: 200, frameHeight: 175});
    game.load.spritesheet('tired1_mouth', 'assets/kuri/breathe/tired1_mouth.png', {frameWidth: 200, frameHeight: 175});

    game.load.spritesheet('tired2_eyes', 'assets/kuri/breathe/tired2_eyes.png', {frameWidth: 200, frameHeight: 175});
    game.load.spritesheet('tired2_mouth', 'assets/kuri/breathe/tired2_mouth.png', {frameWidth: 200, frameHeight: 175});

    game.load.spritesheet('tired3_eyes', 'assets/kuri/breathe/tired3_eyes.png', {frameWidth: 200, frameHeight: 175});
    game.load.spritesheet('tired3_mouth', 'assets/kuri/breathe/tired3_mouth.png', {frameWidth: 200, frameHeight: 175});
}

function loadTransitions(game) {

}