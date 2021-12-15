const defaultFrames = [2, 3, 4, 3, 2, 1, 0 ,1];

function createAnimations(game) {
  createMoveAnims(game);
  createFootAnims(game);
  createLaughingAnims(game);
  createBlinkingAnims(game);
  createTalkingAnims(game);
  createBreatheAnims(game);
  createTransitionAnims(game);
  createReactionAnims(game);

  game.anims.create({
    key: "breatheTransition1",
    frames: game.anims.generateFrameNumbers("breatheTransition1", {
      start: 0,
      end: 1,
    }),
    frameRate: 40,
  });

  game.anims.create({
    key: "breatheTransition1b",
    frames: game.anims.generateFrameNumbers("breatheTransition1b", {
      start: 0,
      end: 3,
    }),
    frameRate: 40,
  });

  game.anims.create({
    key: "breatheTransition4t",
    frames: game.anims.generateFrameNumbers("breatheTransition4t", {
      start: 0,
      end: 2,
    }),
    frameRate: 35,
  });

  game.anims.create({
    key: "breatheTransition4f",
    frames: game.anims.generateFrameNumbers("breatheTransition4f", {
      start: 0,
      end: 2,
    }),
    frameRate: 35,
  });

  game.anims.create({
    key: "teaseTransition2",
    frames: game.anims.generateFrameNumbers("teaseTransition2", {
      start: 0,
      end: 0,
    }),
    frameRate: 40,
  });

  game.anims.create({
    key: "teaseTransition2b",
    frames: game.anims.generateFrameNumbers("teaseTransition2b", {
      start: 0,
      end: 1,
    }),
    frameRate: 40,
  });

  game.anims.create({
    key: "teaseTransition2f",
    frames: game.anims.generateFrameNumbers("teaseTransition2f", {
      start: 0,
      end: 0,
    }),
    frameRate: 40,
  });

  game.anims.create({
    key: "teaseTransition4f",
    frames: game.anims.generateFrameNumbers("breatheTransition4f", {
      start: 0,
      end: 1,
    }),
    frameRate: 35,
  });

  game.anims.create({
    key: "teaseTransition4t",
    frames: game.anims.generateFrameNumbers("breatheTransition4t", {
      start: 0,
      end: 1,
    }),
    frameRate: 35,
  });

  game.anims.create({
    key: "teaseTransition4b",
    frames: game.anims.generateFrameNumbers("teaseTransition4b", {
      start: 0,
      end: 0,
    }),
    frameRate: 35,
  });

  game.anims.create({
    key: "breatheTransition2",
    frames: game.anims.generateFrameNumbers("breatheTransition2", {
      start: 0,
      end: 1,
    }),
    frameRate: 40,
  });

  game.anims.create({
    key: "betweenTransition1f",
    frames: game.anims.generateFrameNumbers("betweenTransition1f", {
      start: 0,
      end: 0,
    }),
    frameRate: 40,
  });

  game.anims.create({
    key: "betweenTransition1c_s",
    frames: game.anims.generateFrameNumbers("betweenTransition1c", {
      start: 0,
      end: 0,
    }),
    frameRate: 40,
  });

  game.anims.create({
    key: "betweenTransition1c_e",
    frames: game.anims.generateFrameNumbers("betweenTransition1c", {
      start: 0,
      end: 3,
    }),
    frameRate: 40,
  });

  game.anims.create({
    key: "betweenTransition3t",
    frames: game.anims.generateFrameNumbers("betweenTransition3t", {
      start: 0,
      end: 4,
    }),
    frameRate: 40,
  });

  game.anims.create({
    key: "betweenTransition3b",
    frames: game.anims.generateFrameNumbers("betweenTransition3b", {
      start: 0,
      end: 3,
    }),
    frameRate: 40,
  });

  game.anims.create({
    key: "laughTransition1b",
    frames: game.anims.generateFrameNumbers("laughTransition1b", {
      start: 0,
      end: 1,
    }),
    frameRate: 40,
  });

  game.anims.create({
    key: "laughTransition1-broken",
    frames: game.anims.generateFrameNumbers("laughTransition1-broken", {
      start: 0,
      end: 1,
    }),
    frameRate: 40,
  });

  game.anims.create({
    key: "laughTransition1b-broken",
    frames: game.anims.generateFrameNumbers("laughTransition1b-broken", {
      start: 0,
      end: 3,
    }),
    frameRate: 40,
  });

  game.anims.create({
    key: "laughTransition4b",
    frames: game.anims.generateFrameNumbers("laughTransition4b", {
      start: 0,
      end: 0,
    }),
    frameRate: 40,
  });

  game.anims.create({
    key: "laughTransition2t",
    frames: game.anims.generateFrameNumbers("laughTransition2t", {
      start: 0,
      end: 4,
    }),
    frameRate: 40,
  });

  game.anims.create({
    key: "moanTransition",
    frames: game.anims.generateFrameNumbers("blink1c", { start: 1, end: 2 }),
    frameRate: 40,
  });

  game.anims.create({
    key: "moanTransition_broken",
    frames: game.anims.generateFrameNumbers("blink4", { start: 1, end: 2 }),
    frameRate: 40,
  });

  game.anims.create({
    key: "toetieTransition",
    frames: game.anims.generateFrameNumbers("toetieTransition", {
      start: 0,
      end: 1,
    }),
    frameRate: 40,
  });

  game.anims.create({
    key: "toetieTransitionb",
    frames: game.anims.generateFrameNumbers("toetieTransition", {
      start: 2,
      end: 2,
    }),
    frameRate: 40,
  });

  game.anims.create({
    key: "tickleLeftOiled",
    frames: game.anims.generateFrameNumbers("leftFootOiled", {
      start: 0,
      end: 4,
    }),
    frameRate: 10,
    repeat: -1,
    yoyo: true,
  });

  game.anims.create({
    key: "tickleLeftFeatherOiled",
    frames: game.anims.generateFrameNumbers("leftFootOiled", {
      start: 5,
      end: 9,
    }),
    frameRate: 10,
    repeat: -1,
    yoyo: true,
  });

  game.anims.create({
    key: "tickleLeftBrushOiled",
    frames: game.anims.generateFrameNumbers("leftFootOiled", {
      start: 10,
      end: 13,
    }),
    frameRate: 10,
    repeat: -1,
    yoyo: true,
  });

  game.anims.create({
    key: "tickleLeftToothbrushOiled",
    frames: game.anims.generateFrameNumbers("leftFootOiled", {
      start: 15,
      end: 19,
    }),
    frameRate: 10,
    repeat: -1,
    yoyo: true,
  });

  game.anims.create({
    key: "tickleLeftTiedOiled",
    frames: game.anims.generateFrameNumbers("leftFootTiedOiled", {
      start: 0,
      end: 7,
    }),
    frameRate: 10,
    repeat: -1,
  });

  game.anims.create({
    key: "rubLeftOiled",
    frames: game.anims.generateFrameNumbers("leftFootOiled", {
      start: 5,
      end: 9,
    }),
    frameRate: 8,
    yoyo: true,
    repeat: -1,
  });

  game.anims.create({
    key: "rubLeftTiedOiled",
    frames: game.anims.generateFrameNumbers("leftFootTiedOiled", {
      start: 0,
      end: 7,
    }),
    frameRate: 8,
    repeat: -1,
  });

  game.anims.create({
    key: "rubLeftScrunchOiled",
    frames: game.anims.generateFrameNumbers("leftFootOiled", {
      start: 2,
      end: 4,
    }),
    frameRate: 10,
  });

  game.anims.create({
    key: "scrunchLeftOiled",
    frames: game.anims.generateFrameNumbers("leftFootOiled", {
      start: 10,
      end: 14,
    }),
  });

  game.anims.create({
    key: "scrunchLeftToetiedOiled",
    frames: game.anims.generateFrameNumbers("leftFootTiedOiled", {
      start: 0,
      end: 0,
    }),
  });

  game.anims.create({
    key: "tickleRightOiled",
    frames: game.anims.generateFrameNumbers("rightFootOiled", {
      start: 0,
      end: 4,
    }),
    frameRate: 10,
    repeat: -1,
    yoyo: true,
  });

  game.anims.create({
    key: "tickleRightFeatherOiled",
    frames: game.anims.generateFrameNumbers("rightFootOiled", {
      start: 5,
      end: 9,
    }),
    frameRate: 10,
    repeat: -1,
    yoyo: true,
  });

  game.anims.create({
    key: "tickleRightBrushOiled",
    frames: game.anims.generateFrameNumbers("rightFootOiled", {
      start: 10,
      end: 13,
    }),
    frameRate: 10,
    repeat: -1,
    yoyo: true,
  });

  game.anims.create({
    key: "tickleRightToothbrushOiled",
    frames: game.anims.generateFrameNumbers("rightFootOiled", {
      start: 15,
      end: 19,
    }),
    frameRate: 10,
    repeat: -1,
    yoyo: true,
  });

  game.anims.create({
    key: "tickleRightTiedOiled",
    frames: game.anims.generateFrameNumbers("rightFootTiedOiled", {
      start: 0,
      end: 7,
    }),
    frameRate: 10,
    repeat: -1,
  });

  game.anims.create({
    key: "rubRightOiled",
    frames: game.anims.generateFrameNumbers("rightFootOiled", {
      start: 5,
      end: 9,
    }),
    frameRate: 8,
    yoyo: true,
    repeat: -1,
  });

  game.anims.create({
    key: "rubRightTiedOiled",
    frames: game.anims.generateFrameNumbers("rightFootTiedOiled", {
      start: 0,
      end: 7,
    }),
    frameRate: 8,
    repeat: -1,
  });

  game.anims.create({
    key: "rubRightScrunchOiled",
    frames: game.anims.generateFrameNumbers("rightFootOiled", {
      start: 2,
      end: 4,
    }),
    frameRate: 10,
  });

  game.anims.create({
    key: "scrunchRightOiled",
    frames: game.anims.generateFrameNumbers("rightFootOiled", {
      start: 10,
      end: 14,
    }),
  });

  game.anims.create({
    key: "scrunchRightToetiedOiled",
    frames: game.anims.generateFrameNumbers("rightFootTiedOiled", {
      start: 0,
      end: 0,
    }),
  });

  game.anims.create({
    key: "rotateToothbrush",
    frames: game.anims.generateFrameNumbers("toothbrush", { start: 0, end: 1 }),
    frameRate: 16,
    repeat: -1,
  });
}

function createMoveAnims(game) {
  game.anims.create({
    key: "upper_10",
    frames: game.anims.generateFrameNumbers("kuri_move", { frames: defaultFrames }),
    frameRate: 10,
    repeat: -1
  });

  game.anims.create({
    key: "upper_12",
    frames: game.anims.generateFrameNumbers("kuri_move", { frames: defaultFrames }),
    frameRate: 12,
    repeat: -1
  });

  game.anims.create({
    key: "upper_14",
    frames: game.anims.generateFrameNumbers("kuri_move", { frames: defaultFrames }),
    frameRate: 14,
    repeat: -1
  });

  game.anims.create({
    key: "upper_16",
    frames: game.anims.generateFrameNumbers("kuri_move", { frames: defaultFrames }),
    frameRate: 16,
    repeat: -1
  });

  game.anims.create({
    key: "upper_18",
    frames: game.anims.generateFrameNumbers("kuri_move", { frames: defaultFrames }),
    frameRate: 18,
    repeat: -1
  });

  game.anims.create({
    key: "upper_20",
    frames: game.anims.generateFrameNumbers("kuri_move", { frames: defaultFrames }),
    frameRate: 20,
    repeat: -1
  });

  game.anims.create({
    key: "upper_22",
    frames: game.anims.generateFrameNumbers("kuri_move", { frames: defaultFrames }),
    frameRate: 22,
    repeat: -1
  });

  game.anims.create({
    key: "upper_24",
    frames: game.anims.generateFrameNumbers("kuri_move", { frames: defaultFrames }),
    frameRate: 24,
    repeat: -1
  });

  game.anims.create({
    key: "upper_26",
    frames: game.anims.generateFrameNumbers("kuri_move", { frames: defaultFrames }),
    frameRate: 26,
    repeat: -1
  });

  game.anims.create({
    key: "upper_28",
    frames: game.anims.generateFrameNumbers("kuri_move", { frames: defaultFrames }),
    frameRate: 28,
    repeat: -1
  });

  game.anims.create({
    key: "upper_30",
    frames: game.anims.generateFrameNumbers("kuri_move", { frames: defaultFrames }),
    frameRate: 30,
    repeat: -1
  });

  game.anims.create({
    key: "nose_10",
    frames: game.anims.generateFrameNumbers("kuri_nose_move", { frames: defaultFrames }),
    frameRate: 10,
    repeat: -1
  });

  game.anims.create({
    key: "nose_12",
    frames: game.anims.generateFrameNumbers("kuri_nose_move", { frames: defaultFrames }),
    frameRate: 12,
    repeat: -1
  });

  game.anims.create({
    key: "nose_14",
    frames: game.anims.generateFrameNumbers("kuri_nose_move", { frames: defaultFrames }),
    frameRate: 14,
    repeat: -1
  });

  game.anims.create({
    key: "nose_16",
    frames: game.anims.generateFrameNumbers("kuri_nose_move", { frames: defaultFrames }),
    frameRate: 16,
    repeat: -1
  });

  game.anims.create({
    key: "nose_18",
    frames: game.anims.generateFrameNumbers("kuri_nose_move", { frames: defaultFrames }),
    frameRate: 18,
    repeat: -1
  });

  game.anims.create({
    key: "nose_20",
    frames: game.anims.generateFrameNumbers("kuri_nose_move", { frames: defaultFrames }),
    frameRate: 20,
    repeat: -1
  });

  game.anims.create({
    key: "nose_22",
    frames: game.anims.generateFrameNumbers("kuri_nose_move", { frames: defaultFrames }),
    frameRate: 22,
    repeat: -1
  });

  game.anims.create({
    key: "nose_24",
    frames: game.anims.generateFrameNumbers("kuri_nose_move", { frames: defaultFrames }),
    frameRate: 24,
    repeat: -1
  });

  game.anims.create({
    key: "nose_26",
    frames: game.anims.generateFrameNumbers("kuri_nose_move", { frames: defaultFrames }),
    frameRate: 26,
    repeat: -1
  });

  game.anims.create({
    key: "nose_28",
    frames: game.anims.generateFrameNumbers("kuri_nose_move", { frames: defaultFrames }),
    frameRate: 28,
    repeat: -1
  });

  game.anims.create({
    key: "nose_30",
    frames: game.anims.generateFrameNumbers("kuri_nose_move", { frames: defaultFrames }),
    frameRate: 30,
    repeat: -1
  });
}

function createFootAnims(game) {
  game.anims.create({
    key: "tickleLeft",
    frames: game.anims.generateFrameNumbers("leftFoot", { start: 0, end: 4 }),
    frameRate: 10,
    repeat: -1,
    yoyo: true,
  });

  game.anims.create({
    key: "tickleLeftFeather",
    frames: game.anims.generateFrameNumbers("leftFoot", { start: 5, end: 9 }),
    frameRate: 10,
    repeat: -1,
    yoyo: true,
  });

  game.anims.create({
    key: "tickleLeftBrush",
    frames: game.anims.generateFrameNumbers("leftFoot", { start: 10, end: 13 }),
    frameRate: 10,
    repeat: -1,
    yoyo: true,
  });

  game.anims.create({
    key: "tickleLeftToothbrush",
    frames: game.anims.generateFrameNumbers("leftFoot", { start: 15, end: 19 }),
    frameRate: 10,
    repeat: -1,
    yoyo: true,
  });

  game.anims.create({
    key: "tickleLeftTied",
    frames: game.anims.generateFrameNumbers("leftFootTied", {
      start: 0,
      end: 7,
    }),
    frameRate: 10,
    repeat: -1,
  });

  game.anims.create({
    key: "tickleRight",
    frames: game.anims.generateFrameNumbers("rightFoot", { start: 0, end: 4 }),
    frameRate: 10,
    repeat: -1,
    yoyo: true,
  });

  game.anims.create({
    key: "tickleRightFeather",
    frames: game.anims.generateFrameNumbers("rightFoot", { start: 5, end: 9 }),
    frameRate: 10,
    repeat: -1,
    yoyo: true,
  });

  game.anims.create({
    key: "tickleRightBrush",
    frames: game.anims.generateFrameNumbers("rightFoot", {
      start: 10,
      end: 13,
    }),
    frameRate: 10,
    repeat: -1,
    yoyo: true,
  });

  game.anims.create({
    key: "tickleRightToothbrush",
    frames: game.anims.generateFrameNumbers("rightFoot", {
      start: 15,
      end: 19,
    }),
    frameRate: 10,
    repeat: -1,
    yoyo: true,
  });

  game.anims.create({
    key: "tickleRightTied",
    frames: game.anims.generateFrameNumbers("rightFootTied", {
      start: 0,
      end: 7,
    }),
    frameRate: 10,
    repeat: -1,
  });

  game.anims.create({
    key: "rubLeft",
    frames: game.anims.generateFrameNumbers("leftFoot", { start: 5, end: 9 }),
    frameRate: 8,
    yoyo: true,
    repeat: -1,
  });

  game.anims.create({
    key: "rubRight",
    frames: game.anims.generateFrameNumbers("rightFoot", { start: 5, end: 9 }),
    frameRate: 8,
    yoyo: true,
    repeat: -1,
  });

  game.anims.create({
    key: "rubLeftTied",
    frames: game.anims.generateFrameNumbers("leftFootTied", {
      start: 0,
      end: 7,
    }),
    frameRate: 8,
    repeat: -1,
  });

  game.anims.create({
    key: "rubRightTied",
    frames: game.anims.generateFrameNumbers("rightFootTied", {
      start: 0,
      end: 7,
    }),
    frameRate: 8,
    repeat: -1,
  });

  game.anims.create({
    key: "rubLeftScrunch",
    frames: game.anims.generateFrameNumbers("leftFoot", { start: 2, end: 4 }),
    frameRate: 10,
  });

  game.anims.create({
    key: "rubRightScrunch",
    frames: game.anims.generateFrameNumbers("rightFoot", { start: 2, end: 4 }),
    frameRate: 10,
  });

  game.anims.create({
    key: "scrunchLeft",
    frames: game.anims.generateFrameNumbers("leftFoot", { start: 10, end: 14 }),
  });

  game.anims.create({
    key: "scrunchRight",
    frames: game.anims.generateFrameNumbers("rightFoot", {
      start: 10,
      end: 14,
    }),
  });

  game.anims.create({
    key: "scrunchLeftToetied",
    frames: game.anims.generateFrameNumbers("leftFootTied", {
      start: 0,
      end: 0,
    }),
  });

  game.anims.create({
    key: "scrunchRightToetied",
    frames: game.anims.generateFrameNumbers("rightFootTied", {
      start: 0,
      end: 0,
    }),
  });
}

function createBlinkingAnims(game) {
  game.anims.create({
    key: "blink1",
    frames: game.anims.generateFrameNumbers("blink1", { start: 0, end: 3 }),
    yoyo: true,
    frameRate: 20,
  });

  game.anims.create({
    key: "blink1c",
    frames: game.anims.generateFrameNumbers("blink1c", { start: 0, end: 3 }),
    yoyo: true,
    frameRate: 20,
  });

  game.anims.create({
    key: "blink2",
    frames: game.anims.generateFrameNumbers("blink2", { start: 0, end: 3 }),
    yoyo: true,
    frameRate: 20,
  });

  game.anims.create({
    key: "blink3",
    frames: game.anims.generateFrameNumbers("blink3", { start: 0, end: 3 }),
    yoyo: true,
    frameRate: 20,
  });

  game.anims.create({
    key: "blink4",
    frames: game.anims.generateFrameNumbers("blink4", { start: 0, end: 3 }),
    yoyo: true,
    frameRate: 20,
  });
}

function createLaughingAnims(game) {
  game.anims.create({
    key:"laughing1_eyes",
    frames: game.anims.generateFrameNumbers("laugh1_eyes", { frames: defaultFrames }),
    frameRate: 16,
    repeat: -1,
  });

  game.anims.create({
    key:"laughing1_mouth",
    frames: game.anims.generateFrameNumbers("laugh1_mouth", { frames: defaultFrames }),
    frameRate: 16,
    repeat: -1,
  });


  game.anims.create({
    key: "laughing2_eyes",
    frames: game.anims.generateFrameNumbers("laugh2_eyes", { frames: defaultFrames }),
    frameRate: 20,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing2_mouth",
    frames: game.anims.generateFrameNumbers("laugh2_mouth", { frames: defaultFrames }),
    frameRate: 20,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing3_eyes",
    frames: game.anims.generateFrameNumbers("laugh3_eyes", { frames: defaultFrames }),
    frameRate: 24,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing3_mouth",
    frames: game.anims.generateFrameNumbers("laugh3_mouth", { frames: defaultFrames }),
    frameRate: 24,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing4_eyes",
    frames: game.anims.generateFrameNumbers("laugh4_eyes", { frames: defaultFrames }),
    frameRate: 28,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing4_mouth",
    frames: game.anims.generateFrameNumbers("laugh4_mouth", { frames: defaultFrames }),
    frameRate: 28,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing1b_mouth",
    frames: game.anims.generateFrameNumbers("laugh1b_mouth", { frames: defaultFrames }),
    frameRate: 18,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing1b_eyes",
    frames: game.anims.generateFrameNumbers("laugh1b_eyes", { frames: defaultFrames }),
    frameRate: 18,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing2b_mouth",
    frames: game.anims.generateFrameNumbers("laugh2b_mouth", { frames: defaultFrames }),
    frameRate: 22,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing2b_eyes",
    frames: game.anims.generateFrameNumbers("laugh2b_eyes", { frames: defaultFrames }),
    frameRate: 22,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing3b_mouth",
    frames: game.anims.generateFrameNumbers("laugh3b_mouth", { frames: defaultFrames }),
    frameRate: 26,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing3b_eyes",
    frames: game.anims.generateFrameNumbers("laugh3b_eyes", { frames: defaultFrames }),
    frameRate: 26,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing4b_mouth",
    frames: game.anims.generateFrameNumbers("laugh4b_mouth", { frames: defaultFrames }),
    frameRate: 30,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing4b_eyes",
    frames: game.anims.generateFrameNumbers("laugh4b_eyes", { frames: defaultFrames }),
    frameRate: 30,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing1f_mouth",
    frames: game.anims.generateFrameNumbers("laugh1f_mouth", { frames: defaultFrames }),
    frameRate: 12,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing1f_eyes",
    frames: game.anims.generateFrameNumbers("laugh1f_eyes", { frames: defaultFrames }),
    frameRate: 12,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing2f_mouth",
    frames: game.anims.generateFrameNumbers("laugh2f_mouth", { frames: defaultFrames }),
    frameRate: 16,
    repeat: -1,
  });
  
  game.anims.create({
    key: "laughing2f_eyes",
    frames: game.anims.generateFrameNumbers("laugh2f_eyes", { frames: defaultFrames }),
    frameRate: 16,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing3f_mouth",
    frames: game.anims.generateFrameNumbers("laugh3f_mouth", { frames: defaultFrames }),
    frameRate: 20,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing3f_eyes",
    frames: game.anims.generateFrameNumbers("laugh3f_eyes", { frames: defaultFrames }),
    frameRate: 20,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing4f_mouth",
    frames: game.anims.generateFrameNumbers("laugh4f_mouth", { frames: defaultFrames }),
    frameRate: 24,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing4f_eyes",
    frames: game.anims.generateFrameNumbers("laugh4f_eyes", { frames: defaultFrames }),
    frameRate: 24,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing1t_mouth",
    frames: game.anims.generateFrameNumbers("laugh1t_mouth", { frames: defaultFrames }),
    frameRate: 18,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing1t_eyes",
    frames: game.anims.generateFrameNumbers("laugh1t_eyes", { frames: defaultFrames }),
    frameRate: 18,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing2t_mouth",
    frames: game.anims.generateFrameNumbers("laugh2t_mouth", { frames: defaultFrames }),
    frameRate: 22,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing2t_eyes",
    frames: game.anims.generateFrameNumbers("laugh2t_eyes", { frames: defaultFrames }),
    frameRate: 22,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing3t_mouth",
    frames: game.anims.generateFrameNumbers("laugh3t_mouth", { frames: defaultFrames }),
    frameRate: 26,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing3t_eyes",
    frames: game.anims.generateFrameNumbers("laugh3t_eyes", { frames: defaultFrames }),
    frameRate: 26,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing4t_mouth",
    frames: game.anims.generateFrameNumbers("laugh4t_mouth", { frames: defaultFrames }),
    frameRate: 30,
    repeat: -1,
  });

  game.anims.create({
    key: "laughing4t_eyes",
    frames: game.anims.generateFrameNumbers("laugh4t_eyes", { frames: defaultFrames }),
    frameRate: 30,
    repeat: -1,
  });

  game.anims.create({
    key: "massage_mouth",
    frames: game.anims.generateFrameNumbers("massage_mouth", { frames: defaultFrames }),
    frameRate: 10,
    repeat: -1,
  });

  game.anims.create({
    key: "massage_eyes",
    frames: game.anims.generateFrameNumbers("massage_eyes", { frames: defaultFrames }),
    frameRate: 10,
    repeat: -1,
  });
}

function createTalkingAnims(game) {
  game.anims.create({
    key: "talking1-1_mouth",
    frames: game.anims.generateFrameNumbers("talking1_mouth", { frames: [0, 1, 2, 3, 4] }),
    frameRate: 7,
    repeat: 3,
  });

  game.anims.create({
    key: "talking1-2_mouth",
    frames: game.anims.generateFrameNumbers("talking1_mouth", { frames: [3, 0, 1, 4, 2] }),
    frameRate: 7,
    repeat: 3,
  });

  game.anims.create({
    key: "talking1-3_mouth",
    frames: game.anims.generateFrameNumbers("talking1_mouth", { frames: [1, 3, 0, 4, 2] }),
    frameRate: 7,
    repeat: 3,
  });

  game.anims.create({
    key: "talking1c-1_mouth",
    frames: game.anims.generateFrameNumbers("talking2_mouth", { frames: [4, 5, 1, 2, 0] }),
    frameRate: 7,
    repeat: 3,
  });

  game.anims.create({
    key: "talking1c-2_mouth",
    frames: game.anims.generateFrameNumbers("talking2_mouth", { frames: [2, 3, 4, 1, 0] }),
    frameRate: 7,
    repeat: 3,
  });

  game.anims.create({
    key: "talking1c-3_mouth",
    frames: game.anims.generateFrameNumbers("talking2_mouth", { frames: [1, 3, 4, 2, 0] }),
    frameRate: 7,
    repeat: 3,
  });

  game.anims.create({
    key: "talking2-1_mouth",
    frames: game.anims.generateFrameNumbers("talking2_mouth", { frames: [0, 1, 2, 3, 4] }),
    frameRate: 7,
    repeat: 3,
  });

  game.anims.create({
    key: "talking2-2_mouth",
    frames: game.anims.generateFrameNumbers("talking2_mouth", { frames: [1, 0, 3, 4, 2] }),
    frameRate: 7,
    repeat: 3,
  });

  game.anims.create({
    key: "talking2-3_mouth",
    frames: game.anims.generateFrameNumbers("talking2_mouth", { frames: [3, 2, 4, 0, 1] }),
    frameRate: 7,
    repeat: 3,
  });

  game.anims.create({
    key: "talking3-1_mouth",
    frames: game.anims.generateFrameNumbers("talking3_mouth", { frames: [0, 1, 2, 3, 4] }),
    frameRate: 7,
    repeat: 3,
  });

  game.anims.create({
    key: "talking3-2_mouth",
    frames: game.anims.generateFrameNumbers("talking3_mouth", { frames: [1, 3, 4, 2, 0] }),
    frameRate: 7,
    repeat: 3,
  });

  game.anims.create({
    key: "talking3-3_mouth",
    frames: game.anims.generateFrameNumbers("talking3_mouth", { frames: [2, 0, 1, 4, 3] }),
    frameRate: 7,
    repeat: 3,
  });

  game.anims.create({
    key: "talking4-1_mouth",
    frames: game.anims.generateFrameNumbers("talking4_mouth", { frames: [0, 1, 6, 2, 4] }),
    frameRate: 7,
    repeat: 3,
  });

  game.anims.create({
    key: "talking4-2_mouth",
    frames: game.anims.generateFrameNumbers("talking4_mouth", { frames: [5, 3, 2, 6, 1] }),
    frameRate: 7,
    repeat: 3,
  });

  game.anims.create({
    key: "talking4-3_mouth",
    frames: game.anims.generateFrameNumbers("talking4_mouth", { frames: [4, 3, 0, 1, 6] }),
    frameRate: 7,
    repeat: 3,
  });
}

function createBreatheAnims(game) {
  game.anims.create({
    key: "tired1_eyes",
    frames: game.anims.generateFrameNumbers("tired1_eyes", { frames: defaultFrames }),
    frameRate: 10,
    repeat: -1,
  });

  game.anims.create({
    key: "tired2_eyes",
    frames: game.anims.generateFrameNumbers("tired2_eyes", { frames: defaultFrames }),
    frameRate: 14,
    repeat: -1,
  });

  game.anims.create({
    key: "tired3_eyes",
    frames: game.anims.generateFrameNumbers("tired3_eyes", { frames: defaultFrames }),
    frameRate: 18,
    repeat: -1,
  });

  game.anims.create({
    key: "tired1_mouth",
    frames: game.anims.generateFrameNumbers("tired1_mouth", { frames: defaultFrames }),
    frameRate: 10,
    repeat: -1,
  });

  game.anims.create({
    key: "tired2_mouth",
    frames: game.anims.generateFrameNumbers("tired2_mouth", { frames: defaultFrames }),
    frameRate: 14,
    repeat: -1,
  });

  game.anims.create({
    key: "tired3_mouth",
    frames: game.anims.generateFrameNumbers("tired3_mouth", { frames: defaultFrames }),
    frameRate: 18,
    repeat: -1,
  });
}

function createTransitionAnims(game) {
  game.anims.create({
    key: "tease1f_transition",
    frames: game.anims.generateFrameNumbers("tease1f_transition", { start: 0, end: 0 }),
    frameRate: 40,
  });

  game.anims.create({
    key: "laughing1_transition",
    frames: game.anims.generateFrameNumbers("blink2", { start: 1, end: 2 }),
    frameRate: 40,
  });

  game.anims.create({
    key: "laughing1b_transition",
    frames: game.anims.generateFrameNumbers("laugh1b_transition", { start: 0, end: 1 }),
    frameRate: 40,
  });

  game.anims.create({
    key: "laughing1f_transition",
    frames: game.anims.generateFrameNumbers("laugh1f_transition", { start: 0, end: 2 }),
    frameRate: 40,
  });

  game.anims.create({
    key: "laughing1t_transition",
    frames: game.anims.generateFrameNumbers("laugh1t_transition", { start: 0, end: 1 }),
    frameRate: 40,
  });
}

function createReactionAnims(game) {
  game.anims.create({
    key: "reaction_surprised_mouth",
    frames: game.anims.generateFrameNumbers("talking2_mouth", { frames: [2, 3, 1, 4, 0]}),
    frameRate: 7,
    repeat: 3,
  });

  game.anims.create({
    key: "reaction_relieved_mouth",
    frames: game.anims.generateFrameNumbers("talking3_mouth", { frames: [0, 1, 2, 4, 2]}),
    frameRate: 7,
    repeat: 3,
  });

  game.anims.create({
    key: "reaction1c",
    frames: game.anims.generateFrameNumbers("reaction1c", { start: 0, end: 4 }),
    frameRate: 7,
    repeat: 3,
  });

  game.anims.create({
    key: "reaction1o",
    frames: game.anims.generateFrameNumbers("reaction1o", { start: 0, end: 2 }),
    frameRate: 40,
  });

  game.anims.create({
    key: "reaction2c",
    frames: game.anims.generateFrameNumbers("reaction2c", { start: 0, end: 4 }),
    frameRate: 7,
    repeat: 3,
  });

  game.anims.create({
    key: "reaction2o",
    frames: game.anims.generateFrameNumbers("reaction2o", { start: 0, end: 2 }),
    frameRate: 40,
  });

  game.anims.create({
    key: "reaction3c",
    frames: game.anims.generateFrameNumbers("reaction3c", { start: 0, end: 4 }),
    frameRate: 7,
    repeat: 3,
  });

  game.anims.create({
    key: "reaction3o",
    frames: game.anims.generateFrameNumbers("reaction3o", { start: 0, end: 2 }),
    frameRate: 40,
  });

  game.anims.create({
    key: "reaction4b",
    frames: game.anims.generateFrameNumbers("reaction4b", { start: 0, end: 1 }),
    frameRate: 30,
  });

  game.anims.create({
    key: "reaction4o",
    frames: game.anims.generateFrameNumbers("reaction4o", { start: 0, end: 4 }),
    frameRate: 7,
    repeat: 3,
  });

  game.anims.create({
    key: "reaction4_broken",
    frames: game.anims.generateFrameNumbers("reaction4_broken", { start: 0, end: 0 }),
    frameRate: 7,
    repeat: 18,
  });

  game.anims.create({
    key: "reaction5o",
    frames: game.anims.generateFrameNumbers("reaction5o", { start: 0, end: 4 }),
    frameRate: 7,
    repeat: 3,
  });

  game.anims.create({
    key: "reaction5_ts",
    frames: game.anims.generateFrameNumbers("reaction5_transition_s", { start: 0, end: 1 }),
    frameRate: 30,
  });

  game.anims.create({
    key: "reaction5_te",
    frames: game.anims.generateFrameNumbers("reaction5_transition_e", { start: 0, end: 1 }),
    frameRate: 30,
  });
}
