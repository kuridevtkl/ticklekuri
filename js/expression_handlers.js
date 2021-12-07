function setStaticExpression(eyesImage, mouthImage) {
    upper.setTexture("kuri_base");
    eyes.setTexture(eyesImage);
    mouth.setTexture(mouthImage);
}

function playFullExpression(upperAnim, eyesAnim, mouthAnim) {
    upper.anims.play(upperAnim);
    eyes.anims.play(eyesAnim);
    mouth.anims.play(mouthAnim);
}

function playEyesExpression(eyesAnim) {
    eyes.anims.play(eyesAnim);
}

function playTalkingExpression(talkingLevel, talkingVariant, completeCallback) {
    let talkingEyes = 'talking' + talkingLevel + '-' + talkingVariant + '_eyes';
    let talkingMouthAnim = 'talking' + talkingLevel + '-' + talkingVariant + '_mouth';

    eyes.anims.remove();
    eyes.setTexture(talkingEyes);
    mouth.anims.play(talkingMouthAnim) 
        .on('animationcomplete', completeCallback);
}