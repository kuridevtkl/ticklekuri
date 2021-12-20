function setStaticExpression(eyesImage, mouthImage) {
  removeListeners();
  idleAnimPlaying = false;
  toolReaction = false;
  upper.setTexture('kuri_base');
  nose.setTexture('kuri_nose');
  eyes.setTexture(eyesImage);
  mouth.setTexture(mouthImage);
}

function playFullExpression(eyesAnim, mouthAnim, speed) {
  removeListeners();
  idleAnimPlaying = false;
  toolReaction = false;
  const upperAnim = 'upper_' + speed;
  const noseAnim = 'nose_' + speed;
  upper.anims.play(upperAnim);
  nose.anims.play(noseAnim);
  eyes.anims.play(eyesAnim);
  mouth.anims.play(mouthAnim);
}

function playChainedExpression(eyesTransition, eyesAnim, mouthAnim, speed) {
  removeListeners();
  idleAnimPlaying = false;
  toolReaction = false;
  const upperAnim = 'upper_' + speed;
  const noseAnim = 'nose_' + speed;
  eyes.anims.play(eyesTransition).on('animationcomplete', () => {
    upper.anims.play(upperAnim);
    nose.anims.play(noseAnim);
    mouth.anims.play(mouthAnim);
    eyes.anims.play(eyesAnim);
    eyes.removeListener('animationcomplete');
  });
}

function playReversedChainedExpression(eyesTransition, eyesAnim, mouthAnim, speed) {
  removeListeners();
  idleAnimPlaying = false;
  toolReaction = false;
  const upperAnim = 'upper_' + speed;
  const noseAnim = 'nose_' + speed;
  eyes.anims.playReverse(eyesTransition).on('animationcomplete', () => {
    upper.anims.play(upperAnim);
    nose.anims.play(noseAnim);
    mouth.anims.play(mouthAnim);
    eyes.anims.play(eyesAnim);
    eyes.removeListener('animationcomplete');
  });
}

function playEyesExpression(eyesAnim) {
  removeListeners();
  idleAnimPlaying = true;
  toolReaction = false;
  eyes.anims.play(eyesAnim);
}

function playTalkingExpression(talkingLevel, talkingVariant) {
  removeListeners();
  idleAnimPlaying = true;
  toolReaction = false;
  const idleSprites = getIdleSprites();
  const eyesImage = 'talking' + talkingLevel + '-' + talkingVariant + '_eyes';
  const mouthAnim = 'talking' + talkingLevel + '-' + talkingVariant + '_mouth';

  eyes.anims.remove();
  eyes.setTexture(eyesImage);
  mouth.anims.play(mouthAnim).on('animationcomplete', () => {
    idleAnimPlaying = false;
    setStaticExpression(idleSprites[0], idleSprites[1]);
    mouth.removeListener('animationcomplete');
  });
}

function playReactionExpression(eyesImage, mouthAnim) {
  removeListeners();
  idleAnimPlaying = true;
  const idleSprites = getIdleSprites();
  mouth.anims.play(mouthAnim).on('animationcomplete', () => {
    idleAnimPlaying = false;
    toolReaction = false;
    setStaticExpression(idleSprites[0], idleSprites[1]);
    mouth.removeListener('animationcomplete');
  });
  eyes.setTexture(eyesImage);
}

function playReactionChainedStart(eyesTransition, eyesImage, mouthAnim) {
  removeListeners();
  idleAnimPlaying = true;
  const idleSprites = getIdleSprites();
  eyes.anims.play(eyesTransition).on('animationcomplete', () => {
    mouth.anims.play(mouthAnim).on('animationcomplete', () => {
      idleAnimPlaying = false;
      toolReaction = false;
      annoyed.visible = false;
      setStaticExpression(idleSprites[0], idleSprites[1]);
      mouth.removeListener('animationcomplete');
    });
    eyes.removeListener('animationcomplete');
    eyes.setTexture(eyesImage);
  });
}

function playReactionChainedEnd(eyesTransition, eyesImage, mouthAnim) {
  removeListeners();
  idleAnimPlaying = true;
  const idleSprites = getIdleSprites();
  eyes.setTexture(eyesImage);
  mouth.anims.play(mouthAnim).on('animationcomplete', () => {
    mouth.removeListener('animationcomplete');
    eyes.anims.play(eyesTransition).on('animationcomplete', () => {
      idleAnimPlaying = false;
      toolReaction = false;
      annoyed.visible = false;
      setStaticExpression(idleSprites[0], idleSprites[1]);
      eyes.removeListener('animationcomplete');
    })
  });
}

function playReactionChainedBoth(eyesTransition1, eyesTransition2, eyesImage, mouthAnim) {
  removeListeners();
  idleAnimPlaying = true;
  const idleSprites = getIdleSprites();
  eyes.anims.play(eyesTransition1).on('animationcomplete', () => {
    eyes.removeListener('animationcomplete');
    mouth.anims.play(mouthAnim).on('animationcomplete', () => {
      mouth.removeListener('animationcomplete');
      eyes.anims.play(eyesTransition2).on('animationcomplete', () => {
        eyes.removeListener('animationcomplete');
        idleAnimPlaying = false;
        toolReaction = false;
        annoyed.visible = false;
        setStaticExpression(idleSprites[0], idleSprites[1]);
      });
    });
    eyes.setTexture(eyesImage);
  })
}

function removeFaceAnims() {
  upper.anims.remove();
  nose.anims.remove();
  eyes.anims.remove();
  mouth.anims.remove();
}

function removeListeners() {
  annoyed.visible = false;
  eyes.removeListener('animationcomplete');
  mouth.removeListener('animationcomplete');
}

function getIdleSprites() {
  if (broken) {
    return ['idle4_eyes', 'idle1_mouth'];
  } else if (pleasure > 1000) {
    return ['idle1c_eyes', 'idle1c_mouth'];
  } else if (maxDesperation < 1500) {
    return ['idle1_eyes', 'idle1_mouth'];
  } else if (maxDesperation < 3200) {
    return ['idle2_eyes', 'idle1_mouth'];
  } else {
    return ['idle3_eyes', 'idle1_mouth'];
  }
}
