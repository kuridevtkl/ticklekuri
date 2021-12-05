var config = {
  type: Phaser.AUTO,
  width: 1100,
  height: 750,
  "transparent": true,
  scene: {
    preload: preload,
    create: create,
    update: update
  }
};

var game = new Phaser.Game(config);
var scene;

function preload ()
{
  this.load.on('complete', () => {
    sizeButtons();
    removeLoadScreen();
  });
  //Static assets
  this.load.image('textbox', 'assets/static/textbox.png');
  this.load.image('stocks', 'assets/static/stocks.png');
  this.load.image('textboxtriangle', 'assets/static/triangle.png');
  //Feet assets
  this.load.spritesheet('leftFoot', 'assets/feet/leftFoot.png', {frameWidth: 154, frameHeight: 285});
  this.load.spritesheet('rightFoot', 'assets/feet/rightFoot.png', {frameWidth: 155, frameHeight: 285});
  this.load.spritesheet('leftFootTied', 'assets/feet/leftFootTied.png', {frameWidth: 155, frameHeight: 285});
  this.load.spritesheet('rightFootTied', 'assets/feet/rightFootTied.png', {frameWidth: 155, frameHeight: 285});
  this.load.image('stockTiesLeft', 'assets/feet/stockTiesLeft.png');
  this.load.image('stockTiesRight', 'assets/feet/stockTiesRight.png');

  this.load.spritesheet('rightFootOiled', 'assets/feet/rightFootOiled.png', {frameWidth: 155, frameHeight: 285});
  this.load.spritesheet('rightFootTiedOiled', 'assets/feet/rightFootTiedOiled.png', {frameWidth: 155, frameHeight: 285});
  this.load.spritesheet('leftFootOiled', 'assets/feet/leftFootOiled.png', {frameWidth: 155, frameHeight: 285});
  this.load.spritesheet('leftFootTiedOiled', 'assets/feet/leftFootTiedOiled.png', {frameWidth: 155, frameHeight: 285});
  //Idle assets
  this.load.image('idle1', 'assets/kuri/idle/idle1.png');
  this.load.image('idle2', 'assets/kuri/idle/idle2.png');
  this.load.image('idle3', 'assets/kuri/idle/idle3.png');
  this.load.image('idle4', 'assets/kuri/idle/idle4.png');
  this.load.image('idle1calm', 'assets/kuri/idle/idle1calm.png');
  //Being tickled/rubbed assets
  this.load.spritesheet('massage', 'assets/kuri/laugh/massage.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('laugh1', 'assets/kuri/laugh/laugh1.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('laugh2', 'assets/kuri/laugh/laugh2.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('laugh3', 'assets/kuri/laugh/laugh3.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('laugh4', 'assets/kuri/laugh/laugh4.png', {frameWidth: 490, frameHeight: 760});

  this.load.spritesheet('laugh1b', 'assets/kuri/laugh/laugh1b.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('laugh2b', 'assets/kuri/laugh/laugh2b.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('laugh3b', 'assets/kuri/laugh/laugh3b.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('laugh4b', 'assets/kuri/laugh/laugh4b.png', {frameWidth: 490, frameHeight: 760});

  this.load.spritesheet('laugh1f', 'assets/kuri/laugh/laugh1f.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('laugh2f', 'assets/kuri/laugh/laugh2f.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('laugh3f', 'assets/kuri/laugh/laugh3f.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('laugh4f', 'assets/kuri/laugh/laugh4f.png', {frameWidth: 490, frameHeight: 760});

  this.load.spritesheet('laugh1t', 'assets/kuri/laugh/laugh1t.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('laugh2t', 'assets/kuri/laugh/laugh2t.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('laugh3t', 'assets/kuri/laugh/laugh3t.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('laugh4t', 'assets/kuri/laugh/laugh4t.png', {frameWidth: 490, frameHeight: 760});
  
  //Being teased assets
  this.load.image('tease', 'assets/kuri/tease/tease.png');
  this.load.image('tease2', 'assets/kuri/tease/tease2.png');
  this.load.image('tease3', 'assets/kuri/tease/tease3.png');
  this.load.image('tease4', 'assets/kuri/tease/tease4.png');
  this.load.image('massagetease', 'assets/kuri/tease/massagetease.png');
  //Tired and catching breath assets
  this.load.spritesheet('tired', 'assets/kuri/breathe/tired.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('tired2', 'assets/kuri/breathe/tired2.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('tired3', 'assets/kuri/breathe/tired3.png', {frameWidth: 490, frameHeight: 760});
  //Blink assets
  this.load.spritesheet('blink1', 'assets/kuri/blink/blink1.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('blink1c', 'assets/kuri/blink/blink1c.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('blink2', 'assets/kuri/blink/blink2.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('blink3', 'assets/kuri/blink/blink3.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('blink4', 'assets/kuri/blink/blink4.png', {frameWidth: 490, frameHeight: 760});
  //Talking assets
  this.load.spritesheet('reaction1c', 'assets/kuri/speech/reaction1_closed.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('reaction1o', 'assets/kuri/speech/reaction1_open.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('reaction2c', 'assets/kuri/speech/reaction2_closed.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('reaction2o', 'assets/kuri/speech/reaction2_open.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('reaction3c', 'assets/kuri/speech/reaction3_closed.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('reaction3o', 'assets/kuri/speech/reaction3_open.png', {frameWidth: 490, frameHeight: 760});

  this.load.spritesheet('reaction4b', 'assets/kuri/speech/reaction1c_begin.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('reaction4o', 'assets/kuri/speech/reaction1c_open.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('reaction4_broken', 'assets/kuri/speech/reaction1c_broken.png', {frameWidth: 490, frameHeight: 760});


  this.load.spritesheet('reaction5o', 'assets/kuri/speech/reaction4_open.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('reaction5_transition_s', 'assets/kuri/speech/reaction4_transition_start.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('reaction5_transition_e', 'assets/kuri/speech/reaction4_transition_end.png', {frameWidth: 490, frameHeight: 760});


  this.load.spritesheet('toetie_reaction', 'assets/kuri/speech/toetie_reaction.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('toetie_reaction_b', 'assets/kuri/speech/toetie_reaction_b.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('toerelease_reaction', 'assets/kuri/speech/toerelease_reaction.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('toetie_reaction_broken', 'assets/kuri/speech/toetie_reaction_broken.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('toerelease_reaction_broken', 'assets/kuri/speech/toerelease_reaction_broken.png', {frameWidth: 490, frameHeight: 760});

  this.load.spritesheet('talking1_1', 'assets/kuri/speech/talking1_1.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('talking1_2', 'assets/kuri/speech/talking1_2.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('talking1_3', 'assets/kuri/speech/talking1_3.png', {frameWidth: 490, frameHeight: 760});

  this.load.spritesheet('talking2_1', 'assets/kuri/speech/talking2_1.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('talking2_2', 'assets/kuri/speech/talking2_2.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('talking2_3', 'assets/kuri/speech/talking2_3.png', {frameWidth: 490, frameHeight: 760});

  this.load.spritesheet('talking3_1', 'assets/kuri/speech/talking3_1.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('talking3_2', 'assets/kuri/speech/talking3_2.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('talking3_3', 'assets/kuri/speech/talking3_3.png', {frameWidth: 490, frameHeight: 760});

  this.load.spritesheet('talking4_1', 'assets/kuri/speech/talking4_1.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('talking4_2', 'assets/kuri/speech/talking4_2.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('talking4_3', 'assets/kuri/speech/talking4_3.png', {frameWidth: 490, frameHeight: 760});

  this.load.spritesheet('talking5_1', 'assets/kuri/speech/talking5_1.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('talking5_2', 'assets/kuri/speech/talking5_2.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('talking5_3', 'assets/kuri/speech/talking5_3.png', {frameWidth: 490, frameHeight: 760});

  this.load.spritesheet('breatheTransition1', 'assets/kuri/transition/breatheTransition1.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('breatheTransition1b', 'assets/kuri/transition/breatheTransition1b.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('breatheTransition2', 'assets/kuri/transition/breatheTransition2.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('breatheTransition4t', 'assets/kuri/transition/breatheTransition4t.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('breatheTransition4f', 'assets/kuri/transition/breatheTransition4f.png', {frameWidth: 490, frameHeight: 760});

  this.load.spritesheet('teaseTransition1f', 'assets/kuri/transition/teaseTransition1f.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('teaseTransition2', 'assets/kuri/transition/teaseTransition2.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('teaseTransition2b', 'assets/kuri/transition/teaseTransition2b.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('teaseTransition2f', 'assets/kuri/transition/teaseTransition2f.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('teaseTransition4b', 'assets/kuri/transition/teaseTransition4b.png', {frameWidth: 490, frameHeight: 760});

  this.load.spritesheet('betweenTransition1f', 'assets/kuri/transition/betweenTransition1f.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('betweenTransition1c', 'assets/kuri/transition/betweenTransition1c.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('betweenTransition3t', 'assets/kuri/transition/betweenTransition3t.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('betweenTransition3b', 'assets/kuri/transition/betweenTransition3b.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('laughTransition1f', 'assets/kuri/transition/laughTransition1f.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('laughTransition1b', 'assets/kuri/transition/laughTransition1b.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('laughTransition1br', 'assets/kuri/transition/laughTransition1br.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('laughTransition1-broken', 'assets/kuri/transition/laughTransition1-broken.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('laughTransition1b-broken', 'assets/kuri/transition/laughTransition1b-broken.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('laughTransition4b', 'assets/kuri/transition/laughTransition4b.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('toetieTransition', 'assets/kuri/transition/toetieTransition.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('laughTransition1t', 'assets/kuri/transition/laughTransition1t.png', {frameWidth: 490, frameHeight: 760});
  this.load.spritesheet('laughTransition2t', 'assets/kuri/transition/laughTransition2t.png', {frameWidth: 490, frameHeight: 760});

  this.load.image('brush', 'assets/tools/brush.png');
  this.load.image('feather', 'assets/tools/feather.png');
  this.load.image('feather2', 'assets/tools/feather2.png');
  this.load.spritesheet('toothbrush', 'assets/tools/toothbrush.png', {frameWidth: 85, frameHeight: 225});

  //Speech and laugh text assets
  this.load.json('teasetext', 'assets/text/default/teasetext.json');
  this.load.json('teasetext2', 'assets/text/default/teasetext2.json');
  this.load.json('teasetext3', 'assets/text/default/teasetext3.json');
  this.load.json('massageteasetext', 'assets/text/massage/massageteasetext.json');

  this.load.json('tiredtext', 'assets/text/default/tiredtext.json');
  this.load.json('tiredtext2', 'assets/text/default/tiredtext2.json');

  this.load.json('laughtext1', 'assets/text/hands/laughtext1.json');
  this.load.json('laughtext2', 'assets/text/hands/laughtext2.json');
  this.load.json('laughtext3', 'assets/text/hands/laughtext3.json');
  this.load.json('laughtext4', 'assets/text/hands/laughtext4.json');
  this.load.json('massagetext', 'assets/text/massage/massagetext.json');

  this.load.json('reactiontext1', 'assets/text/hands/reactiontext1.json');
  this.load.json('reactiontext2', 'assets/text/hands/reactiontext2.json');
  this.load.json('reactiontext3', 'assets/text/hands/reactiontext3.json');
  this.load.json('reactiontext4', 'assets/text/hands/reactiontext4.json');
  this.load.json('calmreactiontext1', 'assets/text/massage/calmreactiontext1.json');
  this.load.json('massagereactiontext', 'assets/text/massage/massagereactiontext.json');
  this.load.json('massagereactiontext2', 'assets/text/massage/massagereactiontext2.json');
  this.load.json('massagereactiontext3', 'assets/text/massage/massagereactiontext3.json');

  this.load.json('idletext1', 'assets/text/idle/idletext1.json');
  this.load.json('idletext2', 'assets/text/idle/idletext2.json');
  this.load.json('idletext3', 'assets/text/idle/idletext3.json');
  this.load.json('idletext4', 'assets/text/idle/idletext4.json');
  this.load.json('massageidletext', 'assets/text/massage/massageidletext.json');

  this.load.json('starttext', 'assets/text/default/starttext.json');
  this.load.json('toetiedtext', 'assets/text/default/toetiedtext.json');
  this.load.json('releasetoetext', 'assets/text/default/toereleasetext.json')

  this.load.json('oiledtext', 'assets/text/default/oiledtext.json');
  this.load.json('oiledremovetext', 'assets/text/default/oiledremovetext.json')

  this.load.json('usetoothbrushtext', 'assets/text/default/usetoothbrushtext.json')

  this.load.json('brush_laughtext1', 'assets/text/brush/laughtext1.json');
  this.load.json('brush_laughtext2', 'assets/text/brush/laughtext2.json');
  this.load.json('brush_laughtext3', 'assets/text/brush/laughtext3.json');
  this.load.json('brush_laughtext4', 'assets/text/brush/laughtext4.json');
  this.load.json('brush_reactiontext1', 'assets/text/brush/reactiontext1.json');
  this.load.json('brush_reactiontext2', 'assets/text/brush/reactiontext2.json');
  this.load.json('brush_reactiontext3', 'assets/text/brush/reactiontext3.json');
  this.load.json('brush_reactiontext4', 'assets/text/brush/reactiontext4.json');

  this.load.json('feather_laughtext1', 'assets/text/feather/laughtext1.json');
  this.load.json('feather_laughtext2', 'assets/text/feather/laughtext2.json');
  this.load.json('feather_laughtext3', 'assets/text/feather/laughtext3.json');
  this.load.json('feather_laughtext4', 'assets/text/feather/laughtext4.json');
  this.load.json('feather_reactiontext1', 'assets/text/feather/reactiontext1.json');
  this.load.json('feather_reactiontext2', 'assets/text/feather/reactiontext2.json');
  this.load.json('feather_reactiontext3', 'assets/text/feather/reactiontext3.json');
  this.load.json('feather_reactiontext4', 'assets/text/feather/reactiontext4.json');

  this.load.json('toothbrush_laughtext1', 'assets/text/toothbrush/laughtext1.json');
  this.load.json('toothbrush_laughtext2', 'assets/text/toothbrush/laughtext2.json');
  this.load.json('toothbrush_laughtext3', 'assets/text/toothbrush/laughtext3.json');
  this.load.json('toothbrush_laughtext4', 'assets/text/toothbrush/laughtext4.json');
  this.load.json('toothbrush_reactiontext1', 'assets/text/toothbrush/reactiontext1.json');
  this.load.json('toothbrush_reactiontext2', 'assets/text/toothbrush/reactiontext2.json');
  this.load.json('toothbrush_reactiontext3', 'assets/text/toothbrush/reactiontext3.json');
  this.load.json('toothbrush_reactiontext4', 'assets/text/toothbrush/reactiontext4.json');
}

function create ()
{
  scene = this;
  upper = this.add.sprite(560, 275, 'idle1').setScale(0.735)
  textbox = this.add.image(555, 40, 'textbox');
  textboxTriangle = this.add.image(555, 76.5, 'textboxtriangle').setScale(.75);
  stockTiesLeft = this.add.image(413, 510, 'stockTiesLeft');
  stockTiesRight = this.add.image(707, 510, 'stockTiesRight');
  stockTiesLeft.visible = false;
  stockTiesRight.visible = false;
  this.add.image(560, 580, 'stocks').setScale(1.1);
  leftFoot = this.add.sprite(410, 550, 'leftFoot', 0);
  rightFoot = this.add.sprite(710, 550, 'rightFoot', 0);

  teasetext = this.cache.json.get('teasetext');
  teasetext2 = this.cache.json.get('teasetext2');
  teasetext3 = this.cache.json.get('teasetext3');
  massageteasetext = this.cache.json.get('massageteasetext');
  tiredtext = this.cache.json.get('tiredtext');
  tiredtext2 = this.cache.json.get('tiredtext2');
  laughtext1 = this.cache.json.get('laughtext1');
  laughtext2 = this.cache.json.get('laughtext2');
  laughtext3 = this.cache.json.get('laughtext3');
  laughtext4 = this.cache.json.get('laughtext4');
  massagetext = this.cache.json.get('massagetext');
  reactiontext1 = this.cache.json.get('reactiontext1');
  reactiontext2 = this.cache.json.get('reactiontext2');
  reactiontext3 = this.cache.json.get('reactiontext3');
  reactiontext4 = this.cache.json.get('reactiontext4');
  calmreactiontext1 = this.cache.json.get('calmreactiontext1');
  massagereactiontext = this.cache.json.get('massagereactiontext');
  massagereactiontext2 = this.cache.json.get('massagereactiontext2');
  massagereactiontext3 = this.cache.json.get('massagereactiontext3');
  idletext1 = this.cache.json.get('idletext1');
  idletext2 = this.cache.json.get('idletext2');
  idletext3 = this.cache.json.get('idletext3');
  idletext4 = this.cache.json.get('idletext4');
  massageidletext = this.cache.json.get('massageidletext');
  starttext = this.cache.json.get('starttext');
  toetiedtext = this.cache.json.get('toetiedtext');
  releasetoetext = this.cache.json.get('releasetoetext');
  oiledtext = this.cache.json.get('oiledtext');
  oiledremovetext = this.cache.json.get('oiledremovetext');
  usetoothbrushtext = this.cache.json.get('usetoothbrushtext');

  leftFoot.setInteractive();
  rightFoot.setInteractive();

  createAnimations(this);

  //Timer for triggering blinking animation
  blinkTimer = this.time.addEvent({
    delay: 6000,
    callback: function(){
      if (givenBreak && speechText.text === "...") {
        if ( broken ) {
          upper.anims.play('blink4');
        }
        else if ( maxDesperation < 1500 ) {
          if (pleasure > 1000) {
            upper.anims.play('blink1c');
          }
          else {
            upper.anims.play('blink1');
          }
        }
        else if ( maxDesperation < 3200 ) {
          upper.anims.play('blink2');
        }
        else {
          upper.anims.play('blink3');
        }
        idleAnimPlaying = false;
      }
    },
    callbackScope: this,
    loop: true
  })

  //Timer to switch foot rotation between left or right
  footRotateTimer = this.time.addEvent({
    delay: 200,
    callback: function(){
      //Check if foot has rotated to boundary, if so rotate away
      if (footCollided.bool) {
        collideTimer = this.time.addEvent({
          delay: 10,
          callback: function(){footCollided.bool = false;},
          callbackScope: this
        });
      }
      //Else randomize rotation direction
      else {
        if( Phaser.Math.Between(0, 100) > 60){
          footRotationDirection.bool = !footRotationDirection.bool
        }
      }

    },
    callbackScope: this,
    loop: true
  });

  //Timer to set shake direction of upper body
  shakeTimer = this.time.addEvent({
    delay: 200,
    callback: function(){
      if (shakeCollided.bool) {
        shakeCollideTimer = this.time.addEvent({
          delay: 10,
          callback: function(){shakeCollided.bool = false;},
          callbackScope: this
        });
      }
      else {
        if( Phaser.Math.Between(0, 100) > 50) {
          shakeDirection.bool = footRotationDirection.bool;
        }
      }

    },
    callbackScope: this,
    loop: true
  });

  //Timer to alternate idle movement of upperbody and feet
  idleTimer = this.time.addEvent({
    delay: 2000,
    callback: function() {
      if (shakeCollided.bool) {
        shakeCollideTimer = this.time.addEvent({
          delay: 2000,
          callback: function(){shakeCollided.bool = false;},
          callbackScope: this
        });
      }
      else {
        leftFootIdleDirection.bool = !leftFootIdleDirection.bool;
        rightFootIdleDirection.bool = !rightFootIdleDirection.bool;
        idleDirection.bool = !idleDirection.bool;
      }
    },
    callbackScope: this,
    loop: true
  });

  //Timer to change direction of idle movement periodically
  idleDirectionTimer = this.time.addEvent({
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
    callbackScope: this,
    loop: true
  });

  //Alternating timers to set idle speech text every 7 seconds
  //Will get appropriate text depending on maxDesperation and whether Kuri was massaged for long enough
  currQuote = getRandomText(starttext);
  upper.anims.play('talking1_' + Phaser.Math.Between(1, 3)).on('animationcomplete', () => {upper.setTexture('idle1')});
  idleSpeechTimerParameters1 = {
    delay: 3000,
    callback: function() {
      currQuote = "...";
      idleSpeechTimer = scene.time.addEvent(idleSpeechTimerParameters2);
    },
    callbackScope: this
  };

  idleSpeechTimerParameters2 = {
    delay: 7000,
    callback: function() {
      if ( !breatheAnimPlaying ) {
        upper.anims.remove();
      }
      if (broken) {
        currQuote = getRandomText(idletext4);
        if ( !breatheAnimPlaying )
          upper.anims.play('talking5_' + Phaser.Math.Between(1, 3)).on('animationcomplete', () => {upper.setTexture('idle4')});
      }
      else if (maxDesperation < 1500) {
        if (pleasure > 1000) {
          currQuote = getRandomText(massageidletext);
          if ( !breatheAnimPlaying )
            upper.anims.play('talking4_' + Phaser.Math.Between(1, 3)).on('animationcomplete', () => {upper.setTexture('idle1calm')});
        }
        else {
          currQuote = getRandomText(idletext1);
          if ( !breatheAnimPlaying )
            upper.anims.play('talking1_' + Phaser.Math.Between(1, 3)).on('animationcomplete', () => {upper.setTexture('idle1')});
        }
      }
      else if (maxDesperation < 3200) {
        currQuote = getRandomText(idletext2);
        if ( !breatheAnimPlaying )
          upper.anims.play('talking2_' + Phaser.Math.Between(1, 3)).on('animationcomplete', () => {upper.setTexture('idle2')});
      }
      else {
        currQuote = getRandomText(idletext3);
        if ( !breatheAnimPlaying )
          upper.anims.play('talking3_' + Phaser.Math.Between(1, 3)).on('animationcomplete', () => {upper.setTexture('idle3')});
      }
      idleAnimPlaying = false;
      idleSpeechTimer = scene.time.addEvent(idleSpeechTimerParameters1);
    },
    callbackScope: this
  };
  idleSpeechTimer = this.time.addEvent(idleSpeechTimerParameters1);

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
    callbackScope: this,
    loop: true
  };
  laughTimer = this.time.addEvent();

  //Declaration of timer to check if pointer held on a foot
  holdTimer = this.time.addEvent();
  reactionTimer = this.time.addEvent();
  teaseTimer = this.time.addEvent();
  breatheTimer = this.time.addEvent();
  breakTimer = this.time.addEvent();

  //Speech and laugh text
  speechText = this.add.text(0, 0, '...',
  {
    fontFamily: "custom, Helvetica",
    fontSize: 26,
    color: "#960018",
    stroke: "#000000",
    strokeThickness: 0,
    align: "center",
    wordWrap: { width: 475, useAdvancedWrap: true }
  });

  upper.on('animationcomplete', function() {
    idleAnimPlaying = false;
    toolReaction = false;
  });

  upper.on('animationstart', function() {
    idleAnimPlaying = true;
  });


  //Add pointer event handlers to feet
  leftFoot.on('pointerover', function() {
    leftTickled = true;
    idleUpperSet = false;
  });

  rightFoot.on('pointerover', function() {
    rightTickled = true;
    idleUpperSet = false;
  });

  //On pointerout, if tired, set next tired-text line to be displayed and update next speech line to be displayed
  //Set givenBreak to true to reset special speech line
  leftFoot.on('pointerout', function() {
    leftTickled = false;
    footAnimPlaying = false;
    leftFoot.anims.remove('tickleLeft');
    leftFoot.anims.remove('scrunchLeft');
    if (!toetied) {
      if (oiled) {
        leftFoot.setTexture('leftFootOiled');
      }
      else {
        leftFoot.setTexture('leftFoot');
      }
    }
    else {
      if (oiled) {
        leftFoot.setTexture('leftFootTiedOiled');
      }
      else {
        leftFoot.setTexture('leftFootTied');
      }
    }
    if (desperation > 3000 || broken) {
      currBreathe = getRandomText(tiredtext2);
    }
    else {
      currBreathe = getRandomText(tiredtext);
    }
    breakTimer = scene.time.addEvent({
      delay: 500,
      callback: function() {
        givenBreak = true;
        updateText();
      },
      callbackScope: scene
    });
  });

  rightFoot.on('pointerout', function() {
    rightTickled = false;
    footAnimPlaying = false;
    rightFoot.anims.remove('tickleRight');
    rightFoot.anims.remove('scrunchRight');
    if (!toetied) {
      if (oiled) {
        rightFoot.setTexture('rightFootOiled');
      }
      else {
        rightFoot.setTexture('rightFoot');
      }
    }
    else {
      if (oiled) {
        rightFoot.setTexture('rightFootTiedOiled');
      }
      else {
        rightFoot.setTexture('rightFootTied');
      }
    }
    if (desperation > 3000 || broken) {
      currBreathe = getRandomText(tiredtext2);
    }
    else {
      currBreathe = getRandomText(tiredtext);
    }
    breakTimer = scene.time.addEvent({
      delay: 500,
      callback: function() {
        givenBreak = true;
        updateText();
      },
      callbackScope: scene
    });
  });
}

function update()
{
  //Get position and rate of change of mouse coordinates
  x1 = x2;
  y1 = y2;
  x2 = this.input.x;
  y2 = this.input.y;
  dx = x2 - x1;
  dy = y2 - y1;

  updateTool(x2, y2, dy);

  //If mode in 'tickle' call tickleUpdate function
  if (mode == 'tickle') {
    leftFoot.setInteractive();
    rightFoot.setInteractive();
    tickleUpdate();
  }
  //Else if mode in 'massage' and currently not tired, call massageUpdate function
  else if (mode == 'massage' && desperation < 1250) {
    leftFoot.setInteractive();
    rightFoot.setInteractive();
    massageUpdate();
  }
  //If mode in 'massage' and is currently tired, default to tickleUpdate and remove interaction of feet
  else {
    leftFoot.removeInteractive();
    rightFoot.removeInteractive();
    tickleUpdate();
  }
  Phaser.Display.Align.In.Center(speechText, textbox);
  //console.log(mode + " " + desperation + " " + maxDesperation + " " + pleasure);
}
