function createTimers(game) {
    //Timer for triggering blinking animation
  blinkTimer = game.time.addEvent({
    delay: 6000,
    callback: function(){
      if (givenBreak && speechText.text === '...') {
        if ( broken ) {
          playEyesExpression('blink4')
        }
        else if ( maxDesperation < 1500 ) {
          if (pleasure > 1000) {
            playEyesExpression('blink1c');
          }
          else {
            playEyesExpression('blink1');
          }
        }
        else if ( maxDesperation < 3200 ) {
          playEyesExpression('blink2');
        }
        else {
          playEyesExpression('blink3');
        }
        idleAnimPlaying = false;
      }
    },
    callbackScope: game,
    loop: true
  })

  //Timer to switch foot rotation between left or right
  footRotateTimer = game.time.addEvent({
    delay: 200,
    callback: function(){
      //Check if foot has rotated to boundary, if so rotate away
      if (footCollided.bool) {
        collideTimer = game.time.addEvent({
          delay: 10,
          callback: function(){footCollided.bool = false;},
          callbackScope: game
        });
      }
      //Else randomize rotation direction
      else {
        if( Phaser.Math.Between(0, 100) > 60){
          footRotationDirection.bool = !footRotationDirection.bool
        }
      }

    },
    callbackScope: game,
    loop: true
  });

  //Timer to set shake direction of upper body
  shakeTimer = game.time.addEvent({
    delay: 200,
    callback: function(){
      if (shakeCollided.bool) {
        shakeCollideTimer = game.time.addEvent({
          delay: 10,
          callback: function(){shakeCollided.bool = false;},
          callbackScope: game
        });
      }
      else {
        if( Phaser.Math.Between(0, 100) > 50) {
          shakeDirection.bool = footRotationDirection.bool;
        }
      }

    },
    callbackScope: game,
    loop: true
  });

  //Timer to alternate idle movement of upperbody and feet
  idleTimer = game.time.addEvent({
    delay: 2000,
    callback: function() {
      if (shakeCollided.bool) {
        shakeCollideTimer = game.time.addEvent({
          delay: 2000,
          callback: function() {shakeCollided.bool = false;},
          callbackScope: game
        });
      }
      else {
        leftFootIdleDirection.bool = !leftFootIdleDirection.bool;
        rightFootIdleDirection.bool = !rightFootIdleDirection.bool;
        idleDirection.bool = !idleDirection.bool;
      }
    },
    callbackScope: game,
    loop: true
  });

  //Timer to change direction of idle movement periodically
  idleDirectionTimer = game.time.addEvent({
    delay: 30000,
    callback: function() {
      if( Phaser.Math.Between(0, 100) > 50 ) {
        leftFootIdleDirection.bool = !leftFootIdleDirection.bool;
      }
      if( Phaser.Math.Between(0, 100) > 50 ) {
        rightFootIdleDirection.bool = !rightFootIdleDirection.bool;
      }
      if( Phaser.Math.Between(0, 100) > 50 ) {
        idleDirection.bool = !idleDirection.bool;
      }
    },
    callbackScope: game,
    loop: true
  });

  //Alternating timers to set idle speech text every 7 seconds
  //Will get appropriate text depending on maxDesperation and whether Kuri was massaged for long enough
  currQuote = getRandomText(starttext);
  playTalkingExpression(1, Phaser.Math.Between(1,3));
  idleAnimPlaying = false;
  idleSpeechTimerParameters1 = {
    delay: 3000,
    callback: function() {
      currQuote = '...';
      idleSpeechTimer = scene.time.addEvent(idleSpeechTimerParameters2);
    },
    callbackScope: game
  };

  idleSpeechTimerParameters2 = {
    delay: 7000,
    callback: function() {
      if ( !breatheAnimPlaying ) {
        removeFaceAnims();
      }
      if (broken) {
        currQuote = getRandomText(idletext4);
        if ( !breatheAnimPlaying )
          playTalkingExpression(4, Phaser.Math.Between(1,3));
      }
      else if (maxDesperation < 1500) {
        if (pleasure > 1000) {
          currQuote = getRandomText(massageidletext);
          if ( !breatheAnimPlaying )
            playTalkingExpression('1c', Phaser.Math.Between(1,3));
        }
        else {
          currQuote = getRandomText(idletext1);
          if ( !breatheAnimPlaying )
            playTalkingExpression(1, Phaser.Math.Between(1,3));
        }
      }
      else if (maxDesperation < 3200) {
        currQuote = getRandomText(idletext2);
        if ( !breatheAnimPlaying )
          playTalkingExpression(2, Phaser.Math.Between(1,3));
      }
      else {
        currQuote = getRandomText(idletext3);
        if ( !breatheAnimPlaying )
          playTalkingExpression(3, Phaser.Math.Between(1,3));
      }
      idleSpeechTimer = scene.time.addEvent(idleSpeechTimerParameters1);
    },
    callbackScope: game
  };
  idleSpeechTimer = game.time.addEvent(idleSpeechTimerParameters1);

  //Timer to change laugh periodically while being tickled
  //Will set appropriate text depending on current desperation
  currLaugh = getRandomLaugh(laughtext1);
  laughTimerParameters = {
    delay: 3000,
    callback: function() {
      if (mode == 'massage') {
        currLaugh = getRandomLaugh(massagetext);
      }
      else {
        if (broken) {
          currLaugh = getRandomLaugh(laughtext4);
        }
        else if (desperation < 1300) {
          currLaugh = getRandomLaugh(laughtext1);
        }
        else if (desperation < 3000) {
          currLaugh = getRandomLaugh(laughtext2);
        }
        else {
          currLaugh = getRandomLaugh(laughtext3);
        }
      }
    },
    callbackScope: game,
    loop: true
  };
  laughTimer = game.time.addEvent();

  //Declaration of timer to check if pointer held on a foot
  holdTimer = game.time.addEvent();
  reactionTimer = game.time.addEvent();
  teaseTimer = game.time.addEvent();
  breatheTimer = game.time.addEvent();
  breakTimer = game.time.addEvent();
}