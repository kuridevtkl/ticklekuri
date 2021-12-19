function setStaticExpression(eyesImage, mouthImage) {
    upper.setTexture('kuri_base');
    nose.setTexture('kuri_nose');
    eyes.setTexture(eyesImage);
    mouth.setTexture(mouthImage);
}

function playFullExpression(eyesAnim, mouthAnim, speed) {
    const upperAnim = 'upper_' + speed;
    const noseAnim = 'nose_' + speed;
    upper.anims.play(upperAnim);
    nose.anims.play(noseAnim);
    eyes.anims.play(eyesAnim);
    mouth.anims.play(mouthAnim);
}

function playChainedExpression(eyesTransition, eyesAnim, mouthAnim, speed) {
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
    eyes.anims.play(eyesAnim);
}

function playTalkingExpression(talkingLevel, talkingVariant) {
    const idleSprites = getIdleSprites();
    const eyesImage = 'talking' + talkingLevel + '-' + talkingVariant + '_eyes';
    const mouthAnim = 'talking' + talkingLevel + '-' + talkingVariant + '_mouth';

    eyes.anims.remove();
    eyes.setTexture(eyesImage);
    mouth.anims.play(mouthAnim).on('animationcomplete', () => {
        setStaticExpression(idleSprites[0], idleSprites[1]);
        mouth.removeListener('animationcomplete');
    });
}

function playReactionExpression(eyesImage, mouthAnim) {
    const idleSprites = getIdleSprites();
    mouth.anims.play(mouthAnim).on('animationcomplete', () => {
        setStaticExpression(idleSprites[0], idleSprites[1]);
        mouth.removeListener('animationcomplete');
    });
    eyes.setTexture(eyesImage);
}

function playChainedReactionExpression(eyesTransition, eyesImage, mouthAnim) {
  eyes.anims.play(eyesTransition).on('animationcomplete', () => {
    eyes.removeListener('animationcomplete');
    eyes.setTexture(eyesImage);
    mouth.anims.play(mouthAnim).on('animationcomplete', () => {
      setStaticExpression(idleSprites[0], idleSprites[1]);
      mouth.removeListener('animationcomplete');
    });
  });
}

function removeFaceAnims() {
    upper.anims.remove();
    nose.anims.remove();
    eyes.anims.remove();
    mouth.anims.remove();
}

function getIdleSprites() {
    if (broken) {
      return ['idle4_eyes', 'idle4_mouth'];
    }
    else if (pleasure > 1000) {
      return ['idle1c_eyes', 'idle1c_mouth'];
    }
    else if (maxDesperation < 1500) {
      return ['idle1_eyes', 'idle1_mouth'];
    }
    else if (maxDesperation < 3200) {
      return ['idle2_eyes', 'idle2_mouth'];
    }
    else {
      return ['idle3_eyes', 'idle3_mouth'];
    }
  }