function loadAssets(game) {
    loadBase(game);
    loadIdle(game);
    loadBlinking(game);

    loadLaughing(game);
    loadTeasing(game);
    loadReactions(game);
    loadBreathing(game);
    loadTalking(game);
    loadTransitions(game);

    loadStatic(game);
    loadFeet(game);
    loadText(game);
    loadTools(game);
}

function loadBase(game) {
    game.load.image('kuri_base', 'assets/kuri/base/kuri_base.png');
    game.load.image('kuri_nose', 'assets/kuri/base/kuri_nose.png');
    game.load.image('annoyed', 'assets/kuri/base/annoyed.png');
    game.load.spritesheet('kuri_move', 'assets/kuri/base/kuri_move.png', {frameWidth: 490, frameHeight: 760});
    game.load.spritesheet('kuri_nose_move', 'assets/kuri/base/kuri_nose_move.png', {frameWidth: 200, frameHeight: 200});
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
    game.load.spritesheet('blink1', 'assets/kuri/blink/blink1.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('blink1c', 'assets/kuri/blink/blink1c.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('blink2', 'assets/kuri/blink/blink2.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('blink3', 'assets/kuri/blink/blink3.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('blink4', 'assets/kuri/blink/blink4.png', {frameWidth: 200, frameHeight: 200});
}

function loadLaughing(game) {
    game.load.spritesheet('laugh1_eyes', 'assets/kuri/laugh/laugh1_eyes.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh1_mouth', 'assets/kuri/laugh/laugh1_mouth.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh2_eyes', 'assets/kuri/laugh/laugh2_eyes.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh2_mouth', 'assets/kuri/laugh/laugh2_mouth.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh3_eyes', 'assets/kuri/laugh/laugh3_eyes.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh3_mouth', 'assets/kuri/laugh/laugh3_mouth.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh4_eyes', 'assets/kuri/laugh/laugh4_eyes.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh4_mouth', 'assets/kuri/laugh/laugh4_mouth.png', {frameWidth: 200, frameHeight: 200});

    game.load.spritesheet('laugh1b_eyes', 'assets/kuri/laugh/laugh1b_eyes.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh1b_mouth', 'assets/kuri/laugh/laugh1b_mouth.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh2b_eyes', 'assets/kuri/laugh/laugh2b_eyes.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh2b_mouth', 'assets/kuri/laugh/laugh2b_mouth.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh3b_eyes', 'assets/kuri/laugh/laugh3b_eyes.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh3b_mouth', 'assets/kuri/laugh/laugh3b_mouth.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh4b_eyes', 'assets/kuri/laugh/laugh4b_eyes.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh4b_mouth', 'assets/kuri/laugh/laugh4b_mouth.png', {frameWidth: 200, frameHeight: 200});

    game.load.spritesheet('laugh1f_eyes', 'assets/kuri/laugh/laugh1f_eyes.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh1f_mouth', 'assets/kuri/laugh/laugh1f_mouth.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh2f_eyes', 'assets/kuri/laugh/laugh2f_eyes.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh2f_mouth', 'assets/kuri/laugh/laugh2f_mouth.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh3f_eyes', 'assets/kuri/laugh/laugh3f_eyes.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh3f_mouth', 'assets/kuri/laugh/laugh3f_mouth.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh4f_eyes', 'assets/kuri/laugh/laugh4f_eyes.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh4f_mouth', 'assets/kuri/laugh/laugh4f_mouth.png', {frameWidth: 200, frameHeight: 200});

    game.load.spritesheet('laugh1t_eyes', 'assets/kuri/laugh/laugh1t_eyes.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh1t_mouth', 'assets/kuri/laugh/laugh1t_mouth.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh2t_eyes', 'assets/kuri/laugh/laugh2t_eyes.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh2t_mouth', 'assets/kuri/laugh/laugh2t_mouth.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh3t_eyes', 'assets/kuri/laugh/laugh3t_eyes.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh3t_mouth', 'assets/kuri/laugh/laugh3t_mouth.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh4t_eyes', 'assets/kuri/laugh/laugh4t_eyes.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh4t_mouth', 'assets/kuri/laugh/laugh4t_mouth.png', {frameWidth: 200, frameHeight: 200});

    game.load.spritesheet('massage_eyes', 'assets/kuri/laugh/massage_eyes.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('massage_mouth', 'assets/kuri/laugh/massage_mouth.png', {frameWidth: 200, frameHeight: 200});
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
    game.load.spritesheet('talking1_mouth', 'assets/kuri/speech/talking1_mouth.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('talking2_mouth', 'assets/kuri/speech/talking2_mouth.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('talking3_mouth', 'assets/kuri/speech/talking3_mouth.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('talking4_mouth', 'assets/kuri/speech/talking4_mouth.png', {frameWidth: 200, frameHeight: 200});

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
    game.load.spritesheet('tired1_eyes', 'assets/kuri/breathe/tired1_eyes.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('tired1_mouth', 'assets/kuri/breathe/tired1_mouth.png', {frameWidth: 200, frameHeight: 200});

    game.load.spritesheet('tired2_eyes', 'assets/kuri/breathe/tired2_eyes.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('tired2_mouth', 'assets/kuri/breathe/tired2_mouth.png', {frameWidth: 200, frameHeight: 200});

    game.load.spritesheet('tired3_eyes', 'assets/kuri/breathe/tired3_eyes.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('tired3_mouth', 'assets/kuri/breathe/tired3_mouth.png', {frameWidth: 200, frameHeight: 200});
}

function loadReactions(game) {
    game.load.image('surprised_eyes', 'assets/kuri/speech/surprised_eyes.png');
    game.load.image('surprised_blush_eyes', 'assets/kuri/speech/surprised_blush_eyes.png');
    game.load.image('surprised_broken_eyes', 'assets/kuri/speech/surprised_broken_eyes.png');

    game.load.image('reaction1_eyes', 'assets/kuri/speech/reaction1_eyes.png');
    game.load.image('reaction1c_eyes', 'assets/kuri/speech/reaction1c_eyes.png');
    game.load.image('reaction2_eyes', 'assets/kuri/speech/reaction2_eyes.png');
    game.load.image('reaction3_eyes', 'assets/kuri/speech/reaction3_eyes.png');
    game.load.image('reaction4_eyes', 'assets/kuri/speech/reaction4_eyes.png');
    game.load.image('reaction4c_eyes', 'assets/kuri/speech/reaction4c_eyes.png');

    game.load.spritesheet('reaction4c_mouth', 'assets/kuri/speech/reaction4c_mouth.png', {frameWidth: 200, frameHeight: 200});
}

function loadTransitions(game) {
    game.load.spritesheet('tease1f_transition', 'assets/kuri/transition/tease1f_transition.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('tease2_transition', 'assets/kuri/transition/tease2_transition.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('tease2f_transition', 'assets/kuri/transition/tease2f_transition.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('tease2b_transition', 'assets/kuri/transition/tease2b_transition.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('tease4b_transition', 'assets/kuri/transition/tease4b_transition.png', {frameWidth: 200, frameHeight: 200});

    game.load.spritesheet('laugh1b_transition', 'assets/kuri/transition/laugh1b_transition.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh1f_transition', 'assets/kuri/transition/laugh1f_transition.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh1t_transition', 'assets/kuri/transition/laugh1t_transition.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('laugh2t_transition', 'assets/kuri/transition/laugh2t_transition.png', {frameWidth: 200, frameHeight: 200});

    game.load.spritesheet('breathe1_transition', 'assets/kuri/transition/breathe1_transition.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('breathe1b_transition', 'assets/kuri/transition/breathe1b_transition.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('breathe2_transition', 'assets/kuri/transition/breathe2_transition.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('breathe4f_transition', 'assets/kuri/transition/breathe4f_transition.png', {frameWidth: 200, frameHeight: 200});

    game.load.spritesheet('between3t_transition', 'assets/kuri/transition/between3t_transition.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('between3b_transition', 'assets/kuri/transition/between3b_transition.png', {frameWidth: 200, frameHeight: 200});

    game.load.spritesheet('broken1b_transition', 'assets/kuri/transition/broken1b_transition.png', {frameWidth: 200, frameHeight: 200});
   
    game.load.spritesheet('reaction1cb_transition', 'assets/kuri/transition/reaction1cb_transition.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('reaction4_transition', 'assets/kuri/transition/reaction4_transition.png', {frameWidth: 200, frameHeight: 200});
    game.load.spritesheet('reaction4c_transition', 'assets/kuri/transition/reaction4c_transition.png', {frameWidth: 200, frameHeight: 200});
}

function loadText(game) {
    game.load.json('teasetext', 'assets/text/default/teasetext.json');
    game.load.json('teasetext2', 'assets/text/default/teasetext2.json');
    game.load.json('teasetext3', 'assets/text/default/teasetext3.json');
    game.load.json('massageteasetext', 'assets/text/massage/massageteasetext.json');

    game.load.json('tiredtext', 'assets/text/default/tiredtext.json');
    game.load.json('tiredtext2', 'assets/text/default/tiredtext2.json');

    game.load.json('laughtext1', 'assets/text/hands/laughtext1.json');
    game.load.json('laughtext2', 'assets/text/hands/laughtext2.json');
    game.load.json('laughtext3', 'assets/text/hands/laughtext3.json');
    game.load.json('laughtext4', 'assets/text/hands/laughtext4.json');
    game.load.json('massagetext', 'assets/text/massage/massagetext.json');

    game.load.json('reactiontext1', 'assets/text/hands/reactiontext1.json');
    game.load.json('reactiontext2', 'assets/text/hands/reactiontext2.json');
    game.load.json('reactiontext3', 'assets/text/hands/reactiontext3.json');
    game.load.json('reactiontext4', 'assets/text/hands/reactiontext4.json');
    game.load.json('calmreactiontext1', 'assets/text/massage/calmreactiontext1.json');
    game.load.json('massagereactiontext', 'assets/text/massage/massagereactiontext.json');
    game.load.json('massagereactiontext2', 'assets/text/massage/massagereactiontext2.json');
    game.load.json('massagereactiontext3', 'assets/text/massage/massagereactiontext3.json');

    game.load.json('idletext1', 'assets/text/idle/idletext1.json');
    game.load.json('idletext2', 'assets/text/idle/idletext2.json');
    game.load.json('idletext3', 'assets/text/idle/idletext3.json');
    game.load.json('idletext4', 'assets/text/idle/idletext4.json');
    game.load.json('massageidletext', 'assets/text/massage/massageidletext.json');

    game.load.json('starttext', 'assets/text/default/starttext.json');
    game.load.json('toetiedtext', 'assets/text/default/toetiedtext.json');
    game.load.json('releasetoetext', 'assets/text/default/toereleasetext.json')

    game.load.json('oiledtext', 'assets/text/default/oiledtext.json');
    game.load.json('oiledremovetext', 'assets/text/default/oiledremovetext.json')

    game.load.json('usetoothbrushtext', 'assets/text/default/usetoothbrushtext.json')

    game.load.json('brush_laughtext1', 'assets/text/brush/laughtext1.json');
    game.load.json('brush_laughtext2', 'assets/text/brush/laughtext2.json');
    game.load.json('brush_laughtext3', 'assets/text/brush/laughtext3.json');
    game.load.json('brush_laughtext4', 'assets/text/brush/laughtext4.json');
    game.load.json('brush_reactiontext1', 'assets/text/brush/reactiontext1.json');
    game.load.json('brush_reactiontext2', 'assets/text/brush/reactiontext2.json');
    game.load.json('brush_reactiontext3', 'assets/text/brush/reactiontext3.json');
    game.load.json('brush_reactiontext4', 'assets/text/brush/reactiontext4.json');

    game.load.json('feather_laughtext1', 'assets/text/feather/laughtext1.json');
    game.load.json('feather_laughtext2', 'assets/text/feather/laughtext2.json');
    game.load.json('feather_laughtext3', 'assets/text/feather/laughtext3.json');
    game.load.json('feather_laughtext4', 'assets/text/feather/laughtext4.json');
    game.load.json('feather_reactiontext1', 'assets/text/feather/reactiontext1.json');
    game.load.json('feather_reactiontext2', 'assets/text/feather/reactiontext2.json');
    game.load.json('feather_reactiontext3', 'assets/text/feather/reactiontext3.json');
    game.load.json('feather_reactiontext4', 'assets/text/feather/reactiontext4.json');

    game.load.json('toothbrush_laughtext1', 'assets/text/toothbrush/laughtext1.json');
    game.load.json('toothbrush_laughtext2', 'assets/text/toothbrush/laughtext2.json');
    game.load.json('toothbrush_laughtext3', 'assets/text/toothbrush/laughtext3.json');
    game.load.json('toothbrush_laughtext4', 'assets/text/toothbrush/laughtext4.json');
    game.load.json('toothbrush_reactiontext1', 'assets/text/toothbrush/reactiontext1.json');
    game.load.json('toothbrush_reactiontext2', 'assets/text/toothbrush/reactiontext2.json');
    game.load.json('toothbrush_reactiontext3', 'assets/text/toothbrush/reactiontext3.json');
    game.load.json('toothbrush_reactiontext4', 'assets/text/toothbrush/reactiontext4.json');
}

function loadTools(game) {
    game.load.image('brush', 'assets/tools/brush.png');
    game.load.image('feather', 'assets/tools/feather.png');
    game.load.image('feather2', 'assets/tools/feather2.png');
    game.load.spritesheet('toothbrush', 'assets/tools/toothbrush.png', {frameWidth: 85, frameHeight: 225});
}