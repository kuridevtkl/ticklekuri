  //Function to update game when in 'tickle' mode
function tickleUpdate() {
    //If pointer on foot and is moving, start displaying laugh and call tickleFoot handler function
    if (leftTickled && (Math.abs(dx) > 1 || Math.abs(dy) > 1 || tool === 'toothbrush')) {
      if (toetied) {
        if (tool === 'brush' && desperation < 800) {
          desperation = 800;
        }
        if (oiled) {
          tickleFoot(leftFoot, leftCenter, rightFoot, rightCenter, rightFootIdleDirection, 'scrunchLeftToetiedOiled', 'tickleLeftTiedOiled');
        }
        else {
          tickleFoot(leftFoot, leftCenter, rightFoot, rightCenter, rightFootIdleDirection, 'scrunchLeftToetied', 'tickleLeftTied');
        }
      }
      else if (tool === 'hands') {
        if (oiled) {
          tickleFoot(leftFoot, leftCenter, rightFoot, rightCenter, rightFootIdleDirection, 'scrunchLeftOiled', 'tickleLeftOiled');
        }
        else {
          tickleFoot(leftFoot, leftCenter, rightFoot, rightCenter, rightFootIdleDirection, 'scrunchLeft', 'tickleLeft');
        }
      }
      else if (tool === 'brush') {
        if (desperation < 800 && !oiled) {
          desperation = 800;
        }
        if (oiled) {
          tickleFoot(leftFoot, leftCenter, rightFoot, rightCenter, rightFootIdleDirection, 'scrunchLeftOiled', 'tickleLeftBrushOiled');
        }
        else {
          tickleFoot(leftFoot, leftCenter, rightFoot, rightCenter, rightFootIdleDirection, 'scrunchLeft', 'tickleLeftBrush');
        }
      }
      else if (tool === 'feather') {
        if (oiled) {
          tickleFoot(leftFoot, leftCenter, rightFoot, rightCenter, rightFootIdleDirection, 'scrunchLeftOiled', 'tickleLeftFeatherOiled');
        }
        else {
          tickleFoot(leftFoot, leftCenter, rightFoot, rightCenter, rightFootIdleDirection, 'scrunchLeft', 'tickleLeftFeather');
        }
      }
      else if (tool === 'toothbrush') {
        if (oiled) {
          tickleFoot(leftFoot, leftCenter, rightFoot, rightCenter, rightFootIdleDirection, 'scrunchLeftOiled', 'tickleLeftToothbrushOiled');
        }
        else {
          tickleFoot(leftFoot, leftCenter, rightFoot, rightCenter, rightFootIdleDirection, 'scrunchLeft', 'tickleLeftToothbrush');
        }
      }
    }
    else if (rightTickled && (Math.abs(dx) > 1 || Math.abs(dy) > 1 || tool === 'toothbrush')) {
      if (toetied) {
        if (tool === 'brush' && desperation < 800) {
          desperation = 800;
        }
        if (oiled) {
          tickleFoot(rightFoot, rightCenter, leftFoot, leftCenter, leftFootIdleDirection, 'scrunchRightToetiedOiled', 'tickleRightTiedOiled');
        }
        else {
          tickleFoot(rightFoot, rightCenter, leftFoot, leftCenter, leftFootIdleDirection, 'scrunchRightToetied', 'tickleRightTied');
        }
      }
      else if (tool === 'hands') {
        if (oiled) {
          tickleFoot(rightFoot, rightCenter, leftFoot, leftCenter, leftFootIdleDirection, 'scrunchRightOiled', 'tickleRightOiled');
        }
        else {
          tickleFoot(rightFoot, rightCenter, leftFoot, leftCenter, leftFootIdleDirection, 'scrunchRight', 'tickleRight');
        }
      }
      else if (tool === 'brush') {
        if (desperation < 800 && !oiled) {
          desperation = 800;
        }
        if (oiled) {
          tickleFoot(rightFoot, rightCenter, leftFoot, leftCenter, leftFootIdleDirection, 'scrunchRightOiled', 'tickleRightBrushOiled');
        }
        else {
          tickleFoot(rightFoot, rightCenter, leftFoot, leftCenter, leftFootIdleDirection, 'scrunchRight', 'tickleRightBrush');
        }
      }
      else if (tool === 'feather') {
        if (oiled) {
          tickleFoot(rightFoot, rightCenter, leftFoot, leftCenter, leftFootIdleDirection, 'scrunchRightOiled', 'tickleRightFeatherOiled');
        }
        else {
          tickleFoot(rightFoot, rightCenter, leftFoot, leftCenter, leftFootIdleDirection, 'scrunchRight', 'tickleRightFeather');
        }
      }
      else if (tool === 'toothbrush') {
        if (oiled) {
          tickleFoot(rightFoot, rightCenter, leftFoot, leftCenter, leftFootIdleDirection, 'scrunchRightOiled', 'tickleRightToothbrushOiled');
        }
        else {
          tickleFoot(rightFoot, rightCenter, leftFoot, leftCenter, leftFootIdleDirection, 'scrunchRight', 'tickleRightToothbrush');
        }
      }
    }
    //If pointer is stationary on a foot and was previously being tickled, start timer to determine if pointer is truly stationary
    //If so, display tease reaction and corresponding speech line
    else if ((leftTickled && ( Math.abs(dx) <= 1 || Math.abs(dy) <= 1 ) && !teaseTimerSet) || (rightTickled && ( Math.abs(dx) <= 1 || Math.abs(dy) <= 1 )) && !teaseTimerSet) {
      if (toetied) {
        if (tool === 'brush' && desperation < 800) {
          desperation = 800;
        }
        if (oiled) {
          scrunchFoot('scrunchLeftToetiedOiled', 'scrunchRightToetiedOiled');
        }
        else {
          scrunchFoot('scrunchLeftToetied', 'scrunchRightToetied');
        }
      }
      else {
        if (oiled) {
          scrunchFoot('scrunchLeftOiled', 'scrunchRightOiled');
        }
        else {
          scrunchFoot('scrunchLeft', 'scrunchRight');
        }
      }
    }
    //If pointer is stationary on foot, and was previously stationary, play idle animation
    else if (leftTickled) {
      if (still) {
        vibrateObject(leftFoot, leftCenter);
      }
      if (!toetied) {
        rotateObject(rightFoot, rightCenter, .0003, idleCollided, rightFootIdleDirection, 5, 100);
        rotateObject(upperContainer, upperCenter, .00005, idleCollided, idleDirection, 1, 200);
      }
    }
    else if (rightTickled) {
      if (still) {
        vibrateObject(rightFoot, rightCenter);
      }
      if (!toetied) {
        rotateObject(leftFoot, leftCenter, .0003, idleCollided, leftFootIdleDirection, 5, 100);
        rotateObject(upperContainer, upperCenter, .00005, idleCollided, idleDirection, 1, 200);
      }
    }
    //Else, pointer is not on foot and is not being tickled
    else if (givenBreak){
      if (laughAnimPlaying) {
        removeFaceAnims();
        laughAnimPlaying = false;
      }
      teaseTimer.remove();
      wasTeased = false;
      tickleState1 = false;
      tickleState2 = false;
      speechText.setFontSize(21);
      speechText.setColor('#960018');
      //Remove desperation over time
      if (desperation > 0) {
        desperation -= 2;
      }
      if (pleasure > 0) {
        pleasure -= 2;
      }

      if (desperation > 1301 && !tiredFootAnimPlaying) {
        tiredFootAnimPlaying = true;
        if (!toetied && !oiled) {
          leftFoot.anims.play('tiredLeftIdle');
          rightFoot.anims.play('tiredRightIdle');
        }
        else if (!toetied && oiled) {
          leftFoot.anims.play('tiredLeftOiledIdle');
          rightFoot.anims.play('tiredRightOiledIdle');
        }
      }
      else if (desperation === 1300 || desperation === 1301) {
          tiredFootAnimPlaying = false;
          leftFootIdleAnim = generateFootIdleAnim('left');
          rightFootIdleAnim = generateFootIdleAnim('right');
          leftFoot.anims.play(leftFootIdleAnim);
          rightFoot.anims.play(rightFootIdleAnim);
      }

      if (broken && desperation > 1300) {
        speechText.setText(currBreathe);
        if (desperation >= 1300 && desperation <= 1302) {
          speechText.setText(getRandomText(reactiontext3));
          //Reset speech to default '...' after 3 seconds
          reactionTimer = scene.time.addEvent({
            delay: 3000,
            callback: function() {
              speechText.setText('...');
            },
            callbackScope: scene
          });
          //Load next speech text to be displayed when massaged/tickled
          if (mode == 'massage') {
            currLaugh = getRandomLaugh(massagetext);
          }
          else {
            currLaugh = getRandomLaugh(laughtext4);
          }
        }
        if (!breatheAnimPlaying) {
          if ( tool === 'toothbrush') {
            playChainedExpression('breathe4t_transition', 'tired3_eyes', 'tired3_mouth', 18);
          }
          else if (tool === 'feather') {
            playChainedExpression('breathe4f_transition', 'tired3_eyes', 'tired3_mouth', 18);
          }
          else {
            playFullExpression('tired3_eyes', 'tired3_mouth', 18);
          }
          breatheAnimPlaying = true;
        }
      }
      else if (aroused && desperation > 1300) {
        speechText.setText(currBreathe);
        if (desperation >= 1300 && desperation <= 1302) {
          speechText.setText(getRandomText(massagereactiontext3));
          //Reset speech to default '...' after 3 seconds
          reactionTimer = scene.time.addEvent({
            delay: 3000,
            callback: function() {
              speechText.setText('...');
            },
            callbackScope: scene
          });
          //Load next speech text to be displayed when massaged/tickled
          if (mode == 'massage') {
            currLaugh = getRandomLaugh(massagetext);
          }
          else {
            currLaugh = getRandomLaugh(laughtext4);
          }
        }
        if (!breatheAnimPlaying) {
          if ( tool === 'hands') {
            playReversedChainedExpression('breathe1a_transition', 'tired4_eyes', 'tired4_mouth', 14);
          }
          else if (tool === 'brush') {
            playReversedChainedExpression('breathe1ba_transition', 'tired4_eyes', 'tired4_mouth', 14);
          }
          else if (tool === 'feather') {
            playReversedChainedExpression('breathe1fa_transition', 'tired4_eyes', 'tired4_mouth', 14);
          }
          else if (tool === 'toothbrush') {
            playReversedChainedExpression('breathe1ta_transition', 'tired4_eyes', 'tired4_mouth', 14);
          }
          else {
            playFullExpression('tired4_eyes', 'tired4_mouth', 14);
          }
          breatheAnimPlaying = true;
        }
      }
      //If depseration is > 3000, start playing tired reaction and display corresponding text
      else if (desperation > 3000) {
        speechText.setText(currBreathe);
        if (desperation >= 3000 && desperation <= 3002) {
          if (mode == 'massage') {
            currLaugh = getRandomLaugh(massagetext);
          }
          else {
            currLaugh = getRandomLaugh(laughtext3);
          }
          //Set breathing speech line
          currBreathe = getRandomText(tiredtext);
          reactionTimerSet = false;
        }
        //Play breathing animation
        if (!breatheAnimPlaying) {
          if ( tool === 'hands' || tool === 'brush' || tool === 'toothbrush') {
            playChainedExpression('breathe2_transition', 'tired2_eyes', 'tired2_mouth', 14);
          }
          else {
            playFullExpression('tired2_eyes', 'tired2_mouth', 14);
          }
          breatheAnimPlaying = true;
        }
        if (desperation == 3001 || desperation == 3002) {
          breatheAnimPlaying = false;
          willBreatheTransition = true;
        }
      }
      //If desperation > 1300, start playing corresponding tired animation
      else if (desperation > 1300) {
        speechText.setText(currBreathe);
        if (desperation >= 1300 && desperation <= 1302) {
          if (broken) {
            speechText.setText(getRandomText(reactiontext4));
          }
          else if (maxDesperation > 3200) {
            speechText.setText(getRandomText(reactiontext3));
          }
          else if (maxDesperation > 1500) {
            speechText.setText(getRandomText(reactiontext2));
          }
          else {
            if (maxPleasure > 1000) {
              speechText.setText(getRandomText(calmreactiontext1));
            }
            else {
              speechText.setText(getRandomText(reactiontext1));
            }
          }
          //Reset speech to default '...' after 3 seconds
          reactionTimer = scene.time.addEvent({
            delay: 3000,
            callback: function() {
              speechText.setText('...');
            },
            callbackScope: scene
          });
          //Load next speech text to be displayed when massaged/tickled
          if (mode == 'massage') {
            currLaugh = getRandomLaugh(massagetext);
          }
          else {
            currLaugh = getRandomLaugh(laughtext1);
          }
        }
        if ( !breatheAnimPlaying ) {
          removeFaceAnims();
          if ( willBreatheTransition || tool === 'hands' || tool === 'feather') {
            playChainedExpression('breathe1_transition', 'tired1_eyes', 'tired1_mouth', 10);
            willBreatheTransition = false;
          }
          else {
            playChainedExpression('breathe1b_transition', 'tired1_eyes', 'tired1_mouth', 10);
          }
          breatheAnimPlaying = true;
        }
      }
      //Else if desperation < 1500, play idling animations
      else {
        //Stop breathing animation
        if (breatheAnimPlaying) {
          removeFaceAnims();
          breatheAnimPlaying = false;
          idleUpperSet = false;
        }

        if (broken) {
          if (!idleAnimPlaying && !idleUpperSet) {
            playReactionChainedBoth('reaction4_begin_transition', 'reaction4_end_transition', 'reaction4_eyes', 'reaction4_mouth');
            idleUpperSet = true;
            wasTired = false;
          }
          if (!reactionTimerSet) {
            speechText.setText(getRandomText(reactiontext4));
            //Reset speech after 3 seconds
            reactionTimer = scene.time.addEvent({
              delay: 3000,
              callback: function() {
                speechText.setText('...');
              },
              callbackScope: scene
            });
          }
        }
        else if (aroused) {
          if (!idleAnimPlaying && !idleUpperSet) {
            let talkingAnim = 'talking5-' + Phaser.Math.Between(1,3) + '_mouth';
            if (wasTired) {
              playReactionChainedStart('reaction1a_transition', 'talking5-3_eyes', talkingAnim)
            }
            else if (tool === 'hands') {
              playReversedReactionChainedStart('laughing1a_transition', 'talking5-3_eyes', talkingAnim);
            }
            else if (tool === 'brush') {
              playReversedReactionChainedStart('laughing1ba_transition', 'talking5-3_eyes', talkingAnim);
            }
            else if (tool === 'feather') {
              playReversedReactionChainedStart('laughing1fa_transition', 'talking5-3_eyes', talkingAnim);
            }
            else if (tool === 'toothbrush') {
              playReversedReactionChainedStart('laughing1fa_transition', 'talking5-3_eyes', talkingAnim);
            }
            else {
              playReactionExpression('talking5-3_eyes', talkingAnim);
            }
            idleUpperSet = true;
            wasTired = false;
          }
          if (!reactionTimerSet) {
            speechText.setText(getRandomText(massagereactiontext3));
            //Reset speech after 3 seconds
            reactionTimer = scene.time.addEvent({
              delay: 3000,
              callback: function() {
                speechText.setText('...');
              },
              callbackScope: scene
            });
          }
        }
        //Idle condition 1 when maxDesperation < 1500
        else if( maxDesperation < 1500 ) {
          if ( !idleUpperSet && !idleAnimPlaying ) {
            if (maxPleasure > 2000) {
              playReactionChainedStart('reaction2c_begin_transition', 'reaction2c_eyes', 'talking2c-1_mouth');
            }
            else if (maxPleasure > 1000) {
              if (tool === 'brush') {
                playReactionChainedStart('reaction1cb_begin_transition', 'reaction1c_eyes', 'reaction1c_mouth');
              }
              else if (tool === 'feather') {
                playReactionChainedStart('reaction1cf_begin_transition', 'reaction1c_eyes', 'reaction1c_mouth');
              }
              else {
                playReactionChainedStart('reaction1c_begin_transition', 'reaction1c_eyes', 'reaction1c_mouth');
              }
            }
            else {
              if (wasTired) {
                playReactionChainedBoth('reaction_close_transition', 'reaction1_end_transition', 'reaction1_eyes', 'reaction1_mouth');
              }
              else if (tool === 'brush' || tool === 'toothbrush') {
                playReactionChainedBoth('reaction_close_transition', 'reaction1_end_transition', 'reaction1_eyes', 'reaction1_mouth');
              }
              else if (tool === 'feather') {
                playReactionChainedBoth('tease1f_transition', 'reaction1_end_transition', 'reaction1_eyes', 'reaction1_mouth');
              }
              else {
                playReactionChainedEnd('reaction1_end_transition', 'reaction1_eyes', 'reaction1_mouth');
              }
              annoyed.visible = true;
            }
            idleUpperSet = true;
            wasTired = false;
          }
          //Timer to play reaction speech directly after being tickled/massaged
          if (!reactionTimerSet) {
            if (maxPleasure > 1000) {
              speechText.setText(getRandomText(calmreactiontext1));
            }
            else {
              speechText.setText(getRandomText(reactiontext1));
            }
            //Reset speech after 3 seconds
            reactionTimer = scene.time.addEvent({
              delay: 3000,
              callback: function() {
                speechText.setText('...');
              },
              callbackScope: scene
            });
          }
        }
        //Idle condition 2 when maxDesperation > 1500
        else if (maxDesperation < 3200)  {
          if (!idleAnimPlaying && !idleUpperSet) {
            if (tool === 'brush' || tool === 'toothbrush') {
              playReactionChainedBoth('reaction_close_transition', 'reaction2_end_transition', 'reaction2_eyes', 'reaction2_mouth');
            }
            else if (tool === 'feather') {
              playReactionChainedBoth('tease1f_transition', 'reaction2_end_transition', 'reaction2_eyes', 'reaction2_mouth');
            }
            else {
              if (wasTired) {
                playReactionChainedBoth('reaction_close_transition', 'reaction2_end_transition', 'reaction2_eyes', 'reaction2_mouth');
              }
              else {
                playReactionChainedEnd('reaction2_end_transition', 'reaction2_eyes', 'reaction2_mouth');
              }
            }
            wasTired = false;
            idleUpperSet = true;
          }
          //Timer to play reaction speech directly after being tickled/massaged
          if (!reactionTimerSet) {
            speechText.setText(getRandomText(reactiontext2));
            //Reset speech after 3 seconds
            reactionTimer = scene.time.addEvent({
              delay: 3000,
              callback: function() {
                speechText.setText('...');
              },
              callbackScope: scene
            });
          }
        }
        //Idle condition 3 when maxDesperation > 3200
        else {
          if (!idleAnimPlaying && !idleUpperSet) {
            if (tool === 'brush' || tool == 'toothbrush') {
              playReactionChainedBoth('reaction_close_transition', 'reaction3_end_transition', 'reaction3_eyes', 'reaction3_mouth');
            }
            else if (tool === 'feather') {
              playReactionChainedBoth('tease1f_transition', 'reaction3_end_transition', 'reaction3_eyes', 'reaction3_mouth');
            }
            else {
              if (wasTired) {
                playReactionChainedBoth('reaction_close_transition', 'reaction3_end_transition', 'reaction3_eyes', 'reaction3_mouth');
              }
              else {
               playReactionChainedEnd('reaction3_end_transition', 'reaction3_eyes', 'reaction3_mouth');
              }
            }
            wasTired = false;
            idleUpperSet = true;
          }
          if (!reactionTimerSet) {
            speechText.setText(getRandomText(reactiontext3));
            reactionTimer = scene.time.addEvent({
              delay: 3000,
              callback: function() {
                speechText.setText('...');
              },
              callbackScope: scene
            });
          }
        }
        //Start playing idle speech if no reaction speech being played
        if (!(reactionTimer.getProgress() < 1)) {
          if (!idleSpeechTimerSet) {
            currQuote = '...'
            idleSpeechTimer = scene.time.addEvent(idleSpeechTimerParameters2);
            idleSpeechTimerSet = true;
          }
          speechText.setText(currQuote);
        }
      }
      //Upper body and feet idle movement
      rotateObject(upperContainer, upperCenter, .00005, shakeCollided, shakeDirection, 1, 200);
      if (!toetied) {
        rotateObject(leftFoot, leftCenter, .0003, idleCollided, leftFootIdleDirection, 5, 100);
        rotateObject(rightFoot, rightCenter, .0003, idleCollided, rightFootIdleDirection, 5, 100);
      }
      reactionTimerSet = true;
      laughTimer.remove();
      laughTimerSet = false;
    }
    //Update max desperation
    if (desperation > maxDesperation) {
      maxDesperation = desperation;
    }
  }

//Function to update game when in 'massage' mode
function massageUpdate() {
    //If pointer on foot and is moving, play massage reaction animation and set appropriate speech text
    if (leftTickled && ( Math.abs(dx) > 1 || Math.abs(dy) > 1 )) {
      if (toetied) {
        if (oiled) {
          massageFoot(leftFoot, leftCenter, rightFoot, rightCenter, rightFootIdleDirection, 'rubLeftTiedOiled', 'scrunchLeftToetiedOiled');
        }
        else {
          massageFoot(leftFoot, leftCenter, rightFoot, rightCenter, rightFootIdleDirection, 'rubLeftTied', 'scrunchLeftToetied');
        }
      }
      else {
        if (oiled) {
          massageFoot(leftFoot, leftCenter, rightFoot, rightCenter, rightFootIdleDirection, 'rubLeftOiled', 'rubLeftScrunchOiled');
        }
        else {
          massageFoot(leftFoot, leftCenter, rightFoot, rightCenter, rightFootIdleDirection, 'rubLeft', 'rubLeftScrunch');
        }
      }
    }
    else if (rightTickled && ( Math.abs(dx) > 1 || Math.abs(dy) > 1 )) {
      if (toetied) {
        if (oiled) {
          massageFoot(rightFoot, rightCenter, leftFoot, leftCenter, leftFootIdleDirection, 'rubRightTiedOiled', 'scrunchRightToetiedOiled');
        }
        else {
          massageFoot(rightFoot, rightCenter, leftFoot, leftCenter, leftFootIdleDirection, 'rubRightTied', 'scrunchRightToetied');
        }
      }
      else {
        if (oiled) {
          massageFoot(rightFoot, rightCenter, leftFoot, leftCenter, leftFootIdleDirection, 'rubRightOiled', 'rubRightScrunchOiled');
        }
        else {
          massageFoot(rightFoot, rightCenter, leftFoot, leftCenter, leftFootIdleDirection, 'rubRight', 'rubRightScrunch');
        }
      }
    }
    //If pointer is stationary on a foot and was previously being tickled, start timer to determine if pointer is truly stationary
    //If so, set massage tease reaction and text
    else if ((leftTickled && ( Math.abs(dx) <= 1 || Math.abs(dy) <= 1 ) && !teaseTimerSet) || (rightTickled && ( Math.abs(dx) <= 1 || Math.abs(dy) <= 1 )) && !teaseTimerSet) {
      if (toetied) {
        if (oiled) {
          scrunchFootMassage('rubLeftTiedOiled', 'rubRightTiedOiled');
        }
        else {
          scrunchFootMassage('rubLeftTied', 'rubRightTied');
        }
      }
      else {
        if (oiled) {
          scrunchFootMassage('rubLeftOiled', 'rubRightOiled');
        }
        else {
          scrunchFootMassage('rubLeft', 'rubRight');
        }
      }
    }
    //If pointer is stationary on foot, and was previously stationary, play idle animation
    else if (leftTickled && !toetied) {
      rotateObject(rightFoot, rightCenter, .0003, idleCollided, rightFootIdleDirection, 5, 100);
      rotateObject(upperContainer, upperCenter, .00005, idleCollided, idleDirection, 1, 200);
    }
    else if (rightTickled && !toetied) {
      rotateObject(leftFoot, leftCenter, .0003, idleCollided, rightFootIdleDirection, 5, 100);
      rotateObject(upperContainer, upperCenter, .00005, idleCollided, idleDirection, 1, 200);
    }
    //Else, pointer is not on foot
    else if (givenBreak) {
      if (laughAnimPlaying) {
        removeFaceAnims();
        laughAnimPlaying = false;
      }
      wasTeased = false;
      teaseTimer.remove();
      //Decrease desperation over time
      if (desperation > 0) {
        desperation -= 2;
      }
      if (pleasure > 0) {
        pleasure -= 2;
      }
      if (broken) {
        if (!idleUpperSet && !idleAnimPlaying) {
          playReactionChainedBoth('reaction4c_begin_transition', 'reaction4c_end_transition', 'reaction4c_eyes', 'reaction4c_mouth');
          idleUpperSet = true;
          idleAnimPlaying = true;
        }
        if (!reactionTimerSet) {
          speechText.setText('... ...');
          reactionTimer = scene.time.addEvent({
            delay: 3000,
            //Reset text after 3 seconds
            callback: function() {
              speechText.setText('...');
            },
            callbackScope: scene
          });
        }
      }
      else if (aroused) {
        if (!idleUpperSet && !idleAnimPlaying) {
          playReactionExpression('talking5-3_eyes', 'talking5-2_mouth');
          idleUpperSet = true;
          idleAnimPlaying = true;
        }
        if (!reactionTimerSet) {
          speechText.setText(massagereactiontext);
          reactionTimer = scene.time.addEvent({
            delay: 3000,
            //Reset text after 3 seconds
            callback: function() {
              speechText.setText('...');
            },
            callbackScope: scene
          });
        }
      }
      //Idle reaction 1 when maxDesperation < 1500
      else if( maxDesperation < 1500 ) {
        if (!idleUpperSet && !idleAnimPlaying) {
          if (maxPleasure > 2000) {
            playReactionExpression('reaction2c_eyes', 'talking2c-3_mouth');
          }
          else if (maxPleasure > 1000) {
            playReactionChainedStart('reaction1c_begin_transition', 'reaction1c_eyes', 'reaction1c_mouth');
          }
          else {
            playReactionChainedStart('reaction1c_begin_transition', 'reaction1c_eyes', 'reaction1c_mouth');
          }
          idleUpperSet = true;
          idleAnimPlaying = true;
        }
        //Play reaction text immediately after being massaged
        if (!reactionTimerSet) {
          if (maxPleasure > 1000) {
            speechText.setText(getRandomText(massagereactiontext));
          }
          else {
            speechText.setText(getRandomText(massagereactiontext3));
          }
          reactionTimer = scene.time.addEvent({
            delay: 3000,
            //Reset text after 3 seconds
            callback: function() {
              speechText.setText('...');
            },
            callbackScope: scene
          });
        }
      }
      //Idle reaction 2 when maxDesperation > 1500
      else if (maxDesperation < 3200)  {
        if (!idleUpperSet && !idleAnimPlaying) {
          playReactionChainedStart('reaction1c_begin_transition', 'reaction1c_eyes', 'reaction1c_mouth');
          idleUpperSet = true;
          idleAnimPlaying = true;
        }
        //Play reaction text immediately after being massaged
        if (!reactionTimerSet) {
          speechText.setText(getRandomText(massagereactiontext2));
          reactionTimer = scene.time.addEvent({
            delay: 3000,
            //Reset text after 3 seconds
            callback: function() {
              speechText.setText('...');
            },
            callbackScope: scene
          });
        }
      }
      //Idle reaction 3 when maxDesperation > 3200
      else {
        if (!idleUpperSet && !idleAnimPlaying) {
          playReactionChainedStart('reaction1c_begin_transition', 'reaction1c_eyes', 'reaction1c_mouth');
          idleUpperSet = true;
          idleAnimPlaying = true;
        }
        //Play reaction text immediately after being massaged
        if (!reactionTimerSet) {
          speechText.setText(getRandomText(massagereactiontext2));
          reactionTimer = scene.time.addEvent({
            //Reset text after 3 seconds
            delay: 3000,
            callback: function() {
              speechText.setText('...');
            },
            callbackScope: scene
          });
        }
      }
      //If no reaction text being played, start displaying idle speech
      if (!(reactionTimer.getProgress() < 1)) {
        if (!idleSpeechTimerSet) {
          currQuote = '...'
          idleSpeechTimer = scene.time.addEvent(idleSpeechTimerParameters2);
          idleSpeechTimerSet = true;
        }
        speechText.setText(currQuote);
      }
      //Play idling animations
      rotateObject(upperContainer, upperCenter, .00005, shakeCollided, shakeDirection, 1, 200);
      if (!toetied) {
        rotateObject(leftFoot, leftCenter, .0003, idleCollided, leftFootIdleDirection, 5, 100);
        rotateObject(rightFoot, rightCenter, .0003, idleCollided, rightFootIdleDirection, 5, 100);
      }
      reactionTimerSet = true;
      laughTimer.remove();
      laughTimerSet = false;
    }
    if (pleasure > maxPleasure) {
      maxPleasure = pleasure;
    }
  }
