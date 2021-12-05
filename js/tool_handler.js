function setCurrentTool() {
  if (tool === 'hands') {
    reactiontext1 = scene.cache.json.get('reactiontext1');
    reactiontext2 = scene.cache.json.get('reactiontext2');
    reactiontext3 = scene.cache.json.get('reactiontext3');
    reactiontext4 = scene.cache.json.get('reactiontext4');
    laughtext1 = scene.cache.json.get('laughtext1');
    laughtext2 = scene.cache.json.get('laughtext2');
    laughtext3 = scene.cache.json.get('laughtext3');
    laughtext4 = scene.cache.json.get('laughtext4');
    updateText()
  }

  else if (tool === 'brush') {
    reactiontext1 = scene.cache.json.get('brush_reactiontext1');
    reactiontext2 = scene.cache.json.get('brush_reactiontext2');
    reactiontext3 = scene.cache.json.get('brush_reactiontext3');
    reactiontext4 = scene.cache.json.get('brush_reactiontext4');
    laughtext1 = scene.cache.json.get('brush_laughtext1');
    laughtext2 = scene.cache.json.get('brush_laughtext2');
    laughtext3 = scene.cache.json.get('brush_laughtext3');
    laughtext4 = scene.cache.json.get('brush_laughtext4');
    updateText()
  }

  else if (tool === 'feather') {
    reactiontext1 = scene.cache.json.get('feather_reactiontext1');
    reactiontext2 = scene.cache.json.get('feather_reactiontext2');
    reactiontext3 = scene.cache.json.get('feather_reactiontext3');
    reactiontext4 = scene.cache.json.get('feather_reactiontext4');
    laughtext1 = scene.cache.json.get('feather_laughtext1');
    laughtext2 = scene.cache.json.get('feather_laughtext2');
    laughtext3 = scene.cache.json.get('feather_laughtext3');
    laughtext4 = scene.cache.json.get('feather_laughtext4');
    updateText()
  }

  else if (tool === 'toothbrush') {
    reactiontext1 = scene.cache.json.get('toothbrush_reactiontext1');
    reactiontext2 = scene.cache.json.get('toothbrush_reactiontext2');
    reactiontext3 = scene.cache.json.get('toothbrush_reactiontext3');
    reactiontext4 = scene.cache.json.get('toothbrush_reactiontext4');
    laughtext1 = scene.cache.json.get('toothbrush_laughtext1');
    laughtext2 = scene.cache.json.get('toothbrush_laughtext2');
    laughtext3 = scene.cache.json.get('toothbrush_laughtext3');
    laughtext4 = scene.cache.json.get('toothbrush_laughtext4');
    updateText()
  }
}

//Function for handling 'mode' button for switching between tickle and rub
function changeMode() {
  if (mode === 'tickle') {
    mode = 'massage';
    $('#modeButton .modeText').html('Mode:&nbsp&nbspTease');
    $('.toolButton').css('background-color', '#2d0007');
    $('.toolButton').css('cursor', 'not-allowed');
    $('.toolButton').attr('disabled', true);
    $('.toolButton').removeClass('hover');
  }
  else {
    mode = 'tickle';
    $('#modeButton .modeText').html('Mode:&nbsp&nbspTickle');
    $('.toolButton').css('background-color', '#960018');
    $('.toolButton').css('cursor', 'pointer');
    $('.toolButton').attr('disabled', false);
    $('.toolButton').addClass('hover');
  }
  updateText();
  laughTimer.remove();
}

function toggleBrush() {
  if (tool != 'brush' && mode === 'tickle') {
    tool = 'brush';
    $('.toolButton').css('background-color', '#960018');
    $('#brushButton').css('background-color', '#5A000E');
    $('#modeButton').css('background-color', '#2d0007');
    $('#modeButton').css('cursor', 'not-allowed');
    $('#modeButton').attr('disabled', true);
    $('#modeButton').removeClass('hover');
    setCurrentTool();
    if (selectedTool != 'brush' && selectedTool != 'hands') {
      selectedTool.destroy();
    }
    selectedTool = scene.add.image(x2, y2, 'brush');
    document.body.style.cursor = 'none';
  }
  else {
    tool = 'hands';
    $('#brushButton').css('background-color', '#960018');
    $('#modeButton').css('background-color', '#960018');
    $('#modeButton').css('cursor', 'pointer');
    $('#modeButton').attr('disabled', false);
    $('#modeButton').addClass('hover');
    setCurrentTool();
    if (selectedTool != 'hands') {
      selectedTool.destroy();
    }
    selectedTool = 'hands';
    document.body.style.cursor = 'auto';
  }
}

function toggleFeather() {
  if (tool != 'feather' && mode === 'tickle') {
    tool = 'feather';
    $('.toolButton').css('background-color', '#960018')
    $('#featherButton').css('background-color', '#5A000E');
    $('#modeButton').css('background-color', '#2d0007');
    $('#modeButton').css('cursor', 'not-allowed');
    $('#modeButton').attr('disabled', true);
    $('#modeButton').removeClass('hover');
    setCurrentTool();
    if (selectedTool != 'feather' && selectedTool != 'hands') {
      selectedTool.destroy();
    }
    selectedTool = scene.add.image(x2, y2, 'feather');
    document.body.style.cursor = 'none';
  }
  else {
    tool = 'hands';
    $('#featherButton').css('background-color', '#960018');
    $('#modeButton').css('background-color', '#960018');
    $('#modeButton').css('cursor', 'pointer');
    $('#modeButton').attr('disabled', false);
    $('#modeButton').addClass('hover');
    setCurrentTool();
    if (selectedTool != 'hands') {
      selectedTool.destroy();
    }
    selectedTool = 'hands';
    document.body.style.cursor = 'auto';
  }
}

function toggleToothbrush() {
  if (tool != 'toothbrush' && mode === 'tickle') {
    tool = 'toothbrush';
    $('.toolButton').css('background-color', '#960018')
    $('#toothbrushButton').css('background-color', '#5A000E');
    $('#modeButton').css('background-color', '#2d0007');
    $('#modeButton').css('cursor', 'not-allowed');
    $('#modeButton').attr('disabled', true);
    $('#modeButton').removeClass('hover');
    setCurrentTool();
    if (selectedTool != 'toothbrush' && selectedTool != 'hands') {
      selectedTool.destroy();
    }
    selectedTool = scene.add.sprite(x2, y2, 'toothbrush');
    selectedTool.anims.play('rotateToothbrush');
    document.body.style.cursor = 'none';

    idleSpeechTimer.remove()
    currQuote = getRandomText(usetoothbrushtext);
    idleSpeechTimer = scene.time.addEvent(idleSpeechTimerParameters1);
    idleSpeechTimerSet = true;
    speechText.setText(currQuote);

    if ( broken && desperation < 1300 ) {
      upper.anims.play('reaction_toetie_broken');
    }
    else if( desperation < 1300 ) {
      if (wasMassaged && (pleasure > 1000)) {
        upper.anims.play('reaction_toetie_b');
      }
      else {
        if (toolReaction) {
          upper.anims.play('reaction_toetie');
        }
        else if (idleAnimPlaying) {
          upper.anims.play('toetieTransition');
          upper.anims.chain('reaction_toetie');
        }
        else {
          upper.anims.play('reaction_toetie');
        }
      }
    }
  }
  else {
    tool = 'hands';
    $('#toothbrushButton').css('background-color', '#960018');
    $('#modeButton').css('background-color', '#960018');
    $('#modeButton').css('cursor', 'pointer');
    $('#modeButton').attr('disabled', false);
    $('#modeButton').addClass('hover');
    setCurrentTool();
    if (selectedTool != 'hands') {
      selectedTool.destroy();
    }
    selectedTool = 'hands';
    document.body.style.cursor = 'auto';
  }
}

function toggleTies() {
  if (toetied) {
    toetied = false;
    idleSpeechTimer.remove()
    currQuote = getRandomText(releasetoetext);
    idleSpeechTimer = scene.time.addEvent(idleSpeechTimerParameters1);
    idleSpeechTimerSet = true;
    speechText.setText(currQuote);
    if ( broken && desperation < 1300 ) {
      upper.anims.play('reaction_toerelease_broken');
    }
    else if ( desperation < 1300 ) {
      if (toolReaction) {
        upper.anims.play('reaction_toerelease');
      }
      else if (idleAnimPlaying) {
        upper.anims.play('toetieTransitionb');
        upper.anims.chain('reaction_toerelease');
      }
      else {
        upper.anims.play('reaction_toerelease');
      }
    }
    if (oiled) {
      leftFoot.setTexture('leftFootOiled');
      rightFoot.setTexture('rightFootOiled');
    }
    else {
      leftFoot.setTexture('leftFoot');
      rightFoot.setTexture('rightFoot');
    }
    stockTiesLeft.visible = false;
    stockTiesRight.visible = false;

    $('#toetieButton').css('background-color', '#960018');
  }
  else {
    toetied = true;
    leftFoot.x = 410;
    leftFoot.y = 550;
    leftFoot.angle = 0;
    rightFoot.x = 710;
    rightFoot.y = 550;
    rightFoot.angle = 0;
    idleSpeechTimer.remove()
    currQuote = getRandomText(toetiedtext);
    idleSpeechTimer = scene.time.addEvent(idleSpeechTimerParameters1);
    idleSpeechTimerSet = true;
    speechText.setText(currQuote);
    if ( broken && desperation < 1300 ) {
      upper.anims.play('reaction_toetie_broken');
    }
    else if( desperation < 1300 ) {
      if (wasMassaged && (pleasure > 1000)) {
        upper.anims.play('reaction_toetie_b');
      }
      else {
        if (toolReaction) {
          upper.anims.play('reaction_toetie');
        }
        else if (idleAnimPlaying) {
          upper.anims.play('toetieTransition');
          upper.anims.chain('reaction_toetie');
        }
        else {
          upper.anims.play('reaction_toetie');
        }
      }
    }

    stockTiesLeft.visible = true;
    stockTiesRight.visible = true;
    if (oiled) {
      leftFoot.setTexture('leftFootTiedOiled');
      rightFoot.setTexture('rightFootTiedOiled');
    }
    else {
      leftFoot.setTexture('leftFootTied');
      rightFoot.setTexture('rightFootTied');
    }

    $('#toetieButton').css('background-color', '#5A000E');
  }
  toolReaction = true;
}

function toggleOil() {
  if (oiled) {
    idleSpeechTimer.remove()
    currQuote = getRandomText(oiledremovetext);
    idleSpeechTimer = scene.time.addEvent(idleSpeechTimerParameters1);
    idleSpeechTimerSet = true;
    speechText.setText(currQuote);
    if ( broken && desperation < 1300 ) {
      upper.anims.play('reaction_toerelease_broken');
    }
    else if ( desperation < 1300 ) {
      if (toolReaction) {
        upper.anims.play('reaction_toerelease');
      }
      else if (idleAnimPlaying) {
        upper.anims.play('toetieTransitionb');
        upper.anims.chain('reaction_toerelease');
      }
      else {
        upper.anims.play('reaction_toerelease');
      }
    }

    if (toetied) {
      leftFoot.setTexture('leftFootTied');
      rightFoot.setTexture('rightFootTied');
    }
    else {
      leftFoot.setTexture('leftFoot');
      rightFoot.setTexture('rightFoot');
    }
    $('#oilButton').css('background-color', '#960018');
    oiled = false;
  }
  else {
    idleSpeechTimer.remove()
    currQuote = getRandomText(oiledtext);
    idleSpeechTimer = scene.time.addEvent(idleSpeechTimerParameters1);
    idleSpeechTimerSet = true;
    speechText.setText(currQuote);
    if ( broken && desperation < 1300 ) {
      upper.anims.play('reaction_toetie_broken');
    }
    else if( desperation < 1300 ) {
      if (wasMassaged && (pleasure > 1000)) {
        upper.anims.play('reaction_toetie_b');
      }
      else {
        if (toolReaction) {
          upper.anims.play('reaction_toetie');
        }
        else if (idleAnimPlaying) {
          upper.anims.play('toetieTransition');
          upper.anims.chain('reaction_toetie');
        }
        else {
          upper.anims.play('reaction_toetie');
        }
      }
    }

    if (toetied) {
      leftFoot.setTexture('leftFootTiedOiled');
      rightFoot.setTexture('rightFootTiedOiled');
    }
    else {
      leftFoot.setTexture('leftFootOiled');
      rightFoot.setTexture('rightFootOiled');
    }
    oiled = true;
    $('#oilButton').css('background-color', '#5A000E');
  }
  toolReaction = true;
}

function updateTool(x, y, dy) {
  if (selectedTool != 'hands' && x < 1025 && x > 75) {
    if (selectedTool.x < 550) {
      selectedTool.flipX = true;
    }
    if (selectedTool.x >= 550) {
      selectedTool.flipX = false;
    }
    if (tool === 'brush') {
      if (selectedTool.flipX) {
        selectedTool.x = x - 30;
      }
      else {
        selectedTool.x = x + 30;
      }
      selectedTool.y = y;
    }
    else if (tool === 'feather') {
      if (leftTickled || rightTickled) {
        if (dy < 0) {
          selectedTool.setTexture('feather2');
        }
        else if (dy > 0){
          selectedTool.setTexture('feather');
        }
      }
      else {
        selectedTool.setTexture('feather');
      }
      if (selectedTool.flipX) {
        selectedTool.x = x - 30;
      }
      else {
        selectedTool.x = x + 30;
      }
      selectedTool.y = y + 50;
    }
    else if (tool === 'toothbrush') {
      if (selectedTool.flipX) {
        selectedTool.x = x - 30;
      }
      else {
        selectedTool.x = x + 30;
      }
      selectedTool.y = y + 85;
    }
  }
}

function toggleSpeech() {
  textbox.visible = !textbox.visible;
  speechText.visible = !speechText.visible;
  textboxTriangle.visible = !textboxTriangle.visible;
  if (textbox.visible) {
    $('#speechButton .modeText').html('Speech:&nbsp&nbspOn');
  }
  else { 
    $('#speechButton .modeText').html('Speech:&nbsp&nbspOff');
  }
}