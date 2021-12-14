//Function for periodically rotating a sprite left or right depending on a collision conditional and alternating direction bool
function rotateObject(sprite, center, rotateSpeed, collision, direction, maxRotation, radius) {
  if ( sprite.angle <= -maxRotation ) {
    collision.bool = true;
    direction.bool = true;
    Phaser.Actions.RotateAroundDistance([sprite], center, rotateSpeed, radius);
    var angleDeg = Math.atan2(sprite.y - center.y, sprite.x - center.x) * 180 / Math.PI;
    sprite.angle = angleDeg+90
  }
  else if ( sprite.angle >= maxRotation ){
    collision.bool = true;
    direction.bool = false;
    Phaser.Actions.RotateAroundDistance([sprite], center, -rotateSpeed, radius);
    var angleDeg = Math.atan2(sprite.y - center.y, sprite.x - center.x) * 180 / Math.PI;
    sprite.angle = angleDeg+90
  }
  else {
    if ( direction.bool ) {
      Phaser.Actions.RotateAroundDistance([sprite], center, rotateSpeed, radius);
      var angleDeg = Math.atan2(sprite.y - center.y, sprite.x - center.x) * 180 / Math.PI;
      sprite.angle = angleDeg+90
    }
    else {
      Phaser.Actions.RotateAroundDistance([sprite], center, -rotateSpeed, radius);
      var angleDeg = Math.atan2(sprite.y - center.y, sprite.x - center.x) * 180 / Math.PI;
      sprite.angle = angleDeg+90
    }
  }
}

function vibrateObject(sprite, center) {
  var direction = true;
  if ( sprite.angle >= currAngle){
    Phaser.Actions.RotateAroundDistance([sprite], center, -.0015, 100);
    var angleDeg = Math.atan2(sprite.y - center.y, sprite.x - center.x) * 180 / Math.PI;
    sprite.angle = angleDeg+90
  }
  else {
    Phaser.Actions.RotateAroundDistance([sprite], center, .004, 100);
    var angleDeg = Math.atan2(sprite.y - center.y, sprite.x - center.x) * 180 / Math.PI;
    sprite.angle = angleDeg+90
  }
}

//Function to handle foot behavior when being tickled
function tickleFoot(foot, footCenter, altFoot, altFootCenter, altRotationDirection, teaseAnim, tickleAnim) {
  //Start laugh timer
  if (!laughTimerSet) {
    laughTimer = scene.time.addEvent(laughTimerParameters);
    laughTimerSet = true;
  }
  if (still) {
    foot.anims.playReverse(teaseAnim);
    foot.anims.chain(tickleAnim);
  }
  if (!footAnimPlaying) {
    foot.anims.play(tickleAnim);
  }
  if (breatheAnimPlaying) {
    removeFaceAnims();
    breatheAnimPlaying = false;
  }
  footAnimPlaying = true;
  breatheAnimPlaying = false;
  teaseAnimPlaying = false;
  //Stop all speech timers
  holdTimer.remove();
  reactionTimer.remove();
  teaseTimer.remove();
  breatheTimer.remove();
  breakTimer.remove();
  idleSpeechTimer.remove();
  teaseTimerSet = false;
  reactionTimerSet = false;
  idleSpeechTimerSet = false;
  givenBreak = false;
  currQuote = "...";
  still = false;
  wasMassaged = false;
  //Set speed of movement
  var rotateSpeed, shakespeed;
  if (broken) {
    rotateSpeed = Phaser.Math.Between(15, 50) / 1000;
    shakeSpeed = Phaser.Math.Between(5,7) / 5000;
  }
  else if (desperation < 1300) {
    rotateSpeed = Phaser.Math.Between(1, 20) / 1000;
    shakeSpeed = Phaser.Math.Between(1,3) / 5000;
  }
  else if (desperation < 3000) {
    rotateSpeed = Phaser.Math.Between(5, 30) / 1000;
    shakeSpeed = Phaser.Math.Between(2,4) / 5000;
  }
  else {
    rotateSpeed = Phaser.Math.Between(10, 40) / 1000;
    shakeSpeed = Phaser.Math.Between(3,5) / 5000;
  }
  if (desperation >= 6000 && oiled && toetied) {
    broken = true;
    desperation = 4000;
  }
  //Set laugh speech to be displayed based on desperation
  if (broken) {
    speechText.setFontSize(27);
    speechText.setColor('#ff0000');
    wasTired = true;
    if(!laughAnimPlaying) {
      if (tool === 'hands') {
        if (tickleState3) {
          //upper.anims.play('breatheTransition2');
          playFullExpression('laughing4_eyes', 'laughing4_mouth', 28);
        }
        else if (desperation < 1300) {
          //upper.anims.play('laughTransition1-broken');
          playFullExpression('laughing4_eyes', 'laughing4_mouth', 28);
        }
        else {
          playFullExpression('laughing4_eyes', 'laughing4_mouth', 28);
        }
      }
      else if (tool === 'brush') {
        /*
        if (wasTeased) {
          upper.anims.playReverse('teaseTransition4b');
          upper.anims.chain('laughing4b');
        }
        else if (tickleState3) {
          upper.anims.play('betweenTransition3b');
          upper.anims.chain('laughing4b')
        }
        else if (desperation < 1300) {
          upper.anims.play('laughTransition1b-broken');
          upper.anims.chain('laughing4b');
        }
        else {
          upper.anims.play('laughing4b');
        }
        */
        playFullExpression('laughing4b_eyes', 'laughing4b_mouth', 30);
      }
      else if (tool === 'feather') {
        //upper.anims.playReverse('breatheTransition4f');
        playFullExpression('laughing4f_eyes', 'laughing4f_mouth', 24);
      }
      else if (tool === 'toothbrush') {
        /*
        if (tickleState3) {
          upper.anims.play('betweenTransition3t')
          upper.anims.chain('laughing4t');
        }
        else {
          upper.anims.playReverse('breatheTransition4t');
          upper.anims.chain('laughing4t');
        }
        */
       playFullExpression('laughing4t_eyes', 'laughing4t_mouth', 30);
      }
      laughAnimPlaying = true;
    }
    if (desperation < 2500) {
      desperation = 2500;
    }
    tickleState3 = false; 
  }
  else if (desperation > 3000) {
    tickleState3 = true;
    wasTired = true;
    if(!laughAnimPlaying) {
      if (tool === 'hands') {
        //upper.anims.playReverse('breatheTransition2');
        playFullExpression('laughing3_eyes', 'laughing3_mouth', 24);
      }
      else if (tool === 'brush') {
        //upper.anims.playReverse('breatheTransition2');
        playFullExpression('laughing3b_eyes', 'laughing3b_mouth', 26);
      }
      else if (tool === 'feather') {
        /*
        if (tickleState2) {
          upper.anims.play('teaseTransition2f');
          upper.anims.chain('laughing3f');
        }
        else {
          upper.anims.play('laughing3f')
        }
        */
       playFullExpression('laughing3f_eyes', 'laughing3f_mouth', 20);
      }
      else if (tool === 'toothbrush') {
        //upper.anims.playReverse('breatheTransition2');
        playFullExpression('laughing3t_eyes', 'laughing3t_mouth', 26);
      }
      laughAnimPlaying = true;
    }
  }
  else if (desperation > 1300) {
    tickleState2 = true;
    wasTired = true;
    if(!laughAnimPlaying) {
      if (tool === 'hands') {
        /*if ( wasTeased || tickleState1) {
          upper.anims.play('teaseTransition2');
        }
        else {
          upper.anims.playReverse('breatheTransition1');
        }*/
        playFullExpression('laughing2_eyes', 'laughing2_mouth', 20);
      }
      else if (tool === 'brush') {
        /*
        if ( wasTeased ) {
          upper.anims.playReverse('teaseTransition2b');
        }
        else {
          upper.anims.playReverse('breatheTransition1b');
        }
        */
        playFullExpression('laughing2b_eyes', 'laughing2b_mouth', 22);
      }
      else if (tool === 'feather') {
        /*
        if ( wasTeased ) {
          upper.anims.play('teaseTransition2f')
        }
        else if (tickleState1) {
          upper.anims.play('betweenTransition1f');
        }
        else {
          upper.anims.playReverse('breatheTransition1');
        }
        */
        playFullExpression('laughing2f_eyes', 'laughing2f_mouth', 16);
      }
      else if (tool === 'toothbrush') {
        //upper.anims.play('laughTransition2t')
        playFullExpression('laughing2t_eyes', 'laughing2t_mouth', 22);
      }
      laughAnimPlaying = true;
    }
  }
  else {
    tickleState1 = true;
    if(!laughAnimPlaying) {
      if (tool === 'hands') {
        if (idleAnimPlaying || wasTeased) {
          playFullExpression("laughing1_eyes", "laughing1_mouth", 16);
        }
        else {
          //upper.anims.play('laughTransition1');
          //upper.anims.chain('laughing1');
          playFullExpression("laughing1_eyes", "laughing1_mouth", 16);
        }
      }
      else if (tool === 'brush') {
        if (idleAnimPlaying || wasTeased) {
          //upper.anims.play('laughTransition1br');
          playFullExpression('laughing1b_eyes', 'laughing1b_mouth', 18);
        }
        else {
          playFullExpression('laughing1b_eyes', 'laughing1b_mouth', 18);
        }
      }
      else if (tool === 'feather') {
        /*
        if (idleAnimPlaying || wasTeased) {
          upper.anims.play('teaseTransition1f');
          upper.anims.chain('laughing1f');
        }
        else {
          upper.anims.play('laughTransition1f');
          upper.anims.chain('laughing1f');
        }
        */
        playFullExpression('laughing1f_eyes', 'laughing1f_mouth', 12)
      }
      else if (tool === 'toothbrush') {
        /*
        if (idleAnimPlaying || wasTeased) {
          upper.anims.play('laughTransition1br');
          upper.anims.chain('laughing1t');
        }
        else {
          upper.anims.play('laughTransition1t');
          upper.anims.chain('laughing1t');
        }
        */
        playFullExpression('laughing1t_eyes', 'laughing1t_mouth', 18);
      }
      laughAnimPlaying = true;
    }
  }
  //Display laugh
  speechText.setText(currLaugh);
  //Animate objects
  rotateObject(upperContainer, upperCenter, shakeSpeed, shakeCollided, shakeDirection, 1, 200);
  if (!toetied) {
    rotateObject(foot, footCenter, rotateSpeed, footCollided, footRotationDirection, 20, 100);
    rotateObject(altFoot, altFootCenter, .0002, idleCollided, altRotationDirection, 5, 100);
  }
  //Increase desperation over time
  if (!broken && (desperation === 5998 
                  || desperation === 5999 
                  || desperation === 3001 
                  || desperation === 1301 
                  || desperation === 1302 
                  || desperation === 3002)) {
    laughAnimPlaying = false;
    desperation += 1
  }
  if (desperation < 4000 && broken) {
    desperation++;
  }
  else if (desperation < 6005 && !broken) {
    desperation++;
  }
  //Set pleasure to 0 after being tickled after certain amount of time
  if (desperation > 1500) {
    pleasure = 0;
  }
  wasTeased = false;
}

function scrunchFoot(leftTeaseAnim, rightTeaseAnim) {
  holdTimer.remove();
  reactionTimer.remove();
  teaseTimer = scene.time.addEvent({
    delay: 300,
    callback: function(){
      if (laughAnimPlaying) {
        removeFaceAnims();
        laughAnimPlaying = false;
      }
      if (broken) {
        if (tool === 'feather' && !teaseAnimPlaying) {
          upper.anims.play('teaseTransition4f').on("animationcomplete", () => {setStaticExpression('tease4_eyes', 'tease4_mouth')});
          teaseAnimPlaying = true;
        }
        else if (tool === 'brush' && !teaseAnimPlaying) {
          upper.anims.play('teaseTransition4b').on("animationcomplete", () => {setStaticExpression('tease4_eyes', 'tease4_mouth')});
          teaseAnimPlaying = true;
        }
        else {
          setStaticExpression('tease4_eyes', 'tease4_mouth');
        }
        speechText.setText(getRandomText(teasetext3));
      }
      else if(desperation > 3000) {
        if ((tool === 'brush' || tool === 'hands') && !teaseAnimPlaying) {
          upper.anims.play('breatheTransition2').on("animationcomplete", () => {setStaticExpression('tease3_eyes', 'tease3_mouth')});
        }
        else {
          setStaticExpression('tease3_eyes', 'tease3_mouth');
        }
        speechText.setText(getRandomText(teasetext2));
        teaseAnimPlaying = true;
      }
      else if(desperation > 1300) {
        if ( tool === 'brush' && !teaseAnimPlaying) {
          upper.anims.play('teaseTransition2b').on("animationcomplete", () => {setStaticExpression('tease2_eyes', 'tease2_mouth')});
          teaseAnimPlaying = true;
        }
        else if ( tool === 'feather' && !teaseAnimPlaying){
          upper.anims.play('teaseTransition2f').on("animationcomplete", () => {setStaticExpression('tease2_eyes', 'tease2_mouth')});
          teaseAnimPlaying = true;
        }
        else {
          upper.anims.play('teaseTransition2').on("animationcomplete", () => {setStaticExpression('tease2_eyes', 'tease2_mouth')});
          teaseAnimPlaying = true;
        }
        speechText.setText(getRandomText(teasetext));
      }
      else {
        if ( tool === 'feather' && !teaseAnimPlaying ) {
          upper.anims.play('teaseTransition1f').on("animationcomplete", () => {setStaticExpression('tease1_eyes', 'tease1_mouth')});
          teaseAnimPlaying = true;
        }
        else if ( tool === 'brush' && !teaseAnimPlaying ) {
          upper.anims.play('laughTransition1b').on("animationcomplete", () => {setStaticExpression('tease1_eyes', 'tease1_mouth')});
          teaseAnimPlaying = true;
        }
        else {
          setStaticExpression('tease1_eyes', 'tease1_mouth');
        }
        speechText.setText(getRandomText(teasetext));
      }
      if (leftTickled) {
        leftFoot.anims.play(leftTeaseAnim);
      }
      if (rightTickled) {
        rightFoot.anims.play(rightTeaseAnim);
      }
      still = true;
      wasTeased = true;
      tickleState1 = false;
      tickleState2 = false;
      tickleState3 = false;
    },
    callbackScope: scene
  });
  if (leftTickled) {
    currAngle = leftFoot.angle;
  }
  if (rightTickled) {
    currAngle = rightFoot.angle;
  }
  teaseTimerSet = true;
  reactionTimerSet = false;
}

//Function to handle behavior when given foot rub
function massageFoot(foot, footCenter, altFoot, altFootCenter, altRotationDirection, massageAnim, teaseAnim) {
  if (!laughTimerSet) {
    laughTimer = scene.time.addEvent(laughTimerParameters);
    laughTimerSet = true;
  }
  if (still) {
    foot.anims.playReverse(teaseAnim);
    foot.anims.chain(massageAnim);
  }
  if (!footAnimPlaying) {
    foot.anims.play(massageAnim);
  }
  //Stop all speech timers from completing
  holdTimer.remove();
  reactionTimer.remove();
  teaseTimer.remove();
  breatheTimer.remove();
  breakTimer.remove();
  idleSpeechTimer.remove();
  teaseTimerSet = false;
  reactionTimerSet = false;
  idleSpeechTimerSet = false;
  givenBreak = false;
  currQuote = "...";
  still = false;
  footAnimPlaying = true;
  //Set movement speed of rotation
  var rotateSpeed = Phaser.Math.Between(1, 5) / 1000;
  var shakeSpeed = Phaser.Math.Between(1,2) / 5000;
  //Set and display speech for foot rub
  if (!laughAnimPlaying) {
    /*
    if (wasTeased || (!wasMassaged && idleAnimPlaying)) {
      upper.anims.play('moan');
    }
    else {
      if (broken) {
        upper.anims.play('moanTransition_broken');
      }
      else {
        upper.anims.play('moanTransition');
      }
      upper.anims.chain('moan');
    }
    */
    playFullExpression('massage_eyes', 'massage_mouth', 10);
    laughAnimPlaying = true;
  }
  speechText.setText(currLaugh);
  //Rotate objects
  rotateObject(upperContainer, upperCenter, shakeSpeed, shakeCollided, shakeDirection, 1, 200);
  if (!toetied) {
    rotateObject(foot, footCenter, rotateSpeed, footCollided, footRotationDirection, 10, 100);
    rotateObject(altFoot, altFootCenter, .0002, idleCollided, altRotationDirection, 5, 100);
  }
  //Reset desperation
  desperation = 0;
  //Increase pleasure over time
  if (pleasure < 1001) {
    pleasure = pleasure + 1;
  }
  //If pleasure reaches 1000, reset maxDesperation
  if (pleasure > 1000) {
    maxDesperation = 0;
    broken = false;
  }
  //Set conditional for being massaged
  wasMassaged = true;
  wasTeased = false;
}

function scrunchFootMassage(leftAnim, rightAnim) {
  holdTimer.remove();
  reactionTimer.remove();
  teaseTimer = scene.time.addEvent({
    delay: 300,
    callback: function(){
      leftFoot.anims.remove(leftAnim);
      rightFoot.anims.remove(rightAnim);
      removeFaceAnims();
      laughAnimPlaying = false;
      setStaticExpression('tease1c_eyes', 'tease1c_mouth');
      speechText.setText(getRandomText(massageteasetext));
      if (leftTickled && !toetied) {
        if (oiled) {
          leftFoot.anims.play('rubLeftScrunchOiled');
        }
        else {
          leftFoot.anims.play('rubLeftScrunch');
        }
      }
      else if (rightTickled && !toetied) {
        if (oiled) {
          rightFoot.anims.play('rubRightScrunchOiled');
        }
        else {
          rightFoot.anims.play('rubRightScrunch');
        }
      }
      still = true;
      wasTeased = true;
    },
    callbackScope: this
  });
  teaseTimerSet = true;
  reactionTimerSet = false;
}
