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

function playEyesExpression(eyesAnim) {
    eyes.anims.play(eyesAnim);
}

function playTalkingExpression(talkingLevel, talkingVariant, completeCallback) {
    const eyesImage = 'talking' + talkingLevel + '-' + talkingVariant + '_eyes';
    const mouthAnim = 'talking' + talkingLevel + '-' + talkingVariant + '_mouth';

    eyes.anims.remove();
    eyes.setTexture(eyesImage);
    mouth.anims.play(mouthAnim) 
        .on('animationcomplete', completeCallback);
}

function playReactionExpression(baseImage, eyesImage, mouthAnim) {
    mouth.anims.play(mouthAnim);
    upper.setTexture(baseImage);
    eyes.setTexture(eyesImage);
}

function removeFaceAnims() {
    upper.anims.remove();
    nose.anims.remove();
    eyes.anims.remove();
    mouth.anims.remove();
}