//Function for returning a random laugh line from laugh arrays
function getRandomLaugh(laughType) {
  var index;
  try {
    //If initial time tickling, set a special speech line to be displayed
    if (givenBreak) {
      index = Phaser.Math.Between(0, laughType.surprisedSpeech.length - 1);
      return laughType.surprisedSpeech[index];
    }
    //Else set a normal laugh to be displayed
    else {
      index = Phaser.Math.Between(0, laughType.defaultSpeech.length - 1);
      return laughType.defaultSpeech[index];
    }
  } catch (e) {
    return laughType.defaultSpeech[0];
  }
}

//Function for returning a random line of speech from speech arrays
function getRandomText(textType) {
  var index = Phaser.Math.Between(0, textType.defaultSpeech.length - 1);
  if (toetied && textType.toetiedSpeech.length != 0 && Phaser.Math.Between(0, 100) >= 50) {
    var index = Phaser.Math.Between(0, textType.toetiedSpeech.length - 1);
    return textType.toetiedSpeech[index]
  }
  if (oiled && textType.oiledSpeech.length != 0 && Phaser.Math.Between(0, 100) >= 50) {
    var index = Phaser.Math.Between(0, textType.oiledSpeech.length - 1);
    return textType.oiledSpeech[index]
  }
  return textType.defaultSpeech[index];

}

//Function to update currText buffer based on desperation
function updateText() {
  if (mode == 'tickle') {
    if (broken) {
      currLaugh = getRandomLaugh(laughtext4);
    }
    else if (desperation < 1500) {
      currLaugh = getRandomLaugh(laughtext1);
    }
    else if (desperation < 3000) {
      currLaugh = getRandomLaugh(laughtext2);
    }
    else {
      currLaugh = getRandomLaugh(laughtext3);
    }
  }
  else {
    currLaugh = getRandomLaugh(massagetext);
  }
}
