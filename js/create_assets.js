function createAssets() {
  upperContainer = main.add.container(560, 275);

  const upperScale = 0.72;
  upper = main.add.sprite(0, 0, clothingOptions[0], 2).setScale(upperScale);
  hairFront = main.add.sprite(0, 0, hairstyleOptions[0]  + '_front', 2).setScale(upperScale);
  hairBack = main.add.sprite(0, 0, hairstyleOptions[0] + '_back', 2).setScale(upperScale);
  hairShadow = main.add.sprite(0, 0, hairstyleOptions[0]  + '_shadow', 2).setScale(upperScale);

  mouth = main.add.sprite(0, -8, 'idle1_mouth').setScale(upperScale);
  eyes = main.add.sprite(0, -8, 'idle1_eyes').setScale(upperScale);
  nose = main.add.sprite(0, -8, 'kuri_nose', 2).setScale(upperScale);

  blindfold = main.add.sprite(0, -8, 'blindfold', 2).setScale(upperScale);
  annoyed = main.add.sprite(-60, -100, 'annoyed').setScale(upperScale);

  upperContainer.add(hairBack);
  upperContainer.add(upper);
  upperContainer.add(hairShadow);
  upperContainer.add(eyes);
  upperContainer.add(blindfold);
  upperContainer.add(hairFront);
  upperContainer.add(mouth);
  upperContainer.add(nose);
  upperContainer.add(annoyed);

  blindfold.visible = false;
  annoyed.visible = false;

  textbox = main.add.image(555, 50, 'textbox').setAlpha(0.95);
  textboxTriangle = main.add.image(555, 91.5, 'textboxtriangle').setScale(.75).setAlpha(0.95);
  stockTiesLeft = main.add.image(413, 510, 'stockTiesLeft');
  stockTiesRight = main.add.image(707, 510, 'stockTiesRight');
  stockTiesLeft.visible = false;
  stockTiesRight.visible = false;
  main.add.image(560, 580, 'stocks').setScale(1.1);
  leftFoot = main.add.sprite(410, 555, 'leftFoot', 0);
  rightFoot = main.add.sprite(710, 555, 'rightFoot', 0);

  teasetext = main.cache.json.get('teasetext');
  teasetext2 = main.cache.json.get('teasetext2');
  teasetext3 = main.cache.json.get('teasetext3');
  massageteasetext = main.cache.json.get('massageteasetext');
  tiredtext = main.cache.json.get('tiredtext');
  tiredtext2 = main.cache.json.get('tiredtext2');
  laughtext1 = main.cache.json.get('laughtext1');
  laughtext2 = main.cache.json.get('laughtext2');
  laughtext3 = main.cache.json.get('laughtext3');
  laughtext4 = main.cache.json.get('laughtext4');
  massagetext = main.cache.json.get('massagetext');
  reactiontext1 = main.cache.json.get('reactiontext1');
  reactiontext2 = main.cache.json.get('reactiontext2');
  reactiontext3 = main.cache.json.get('reactiontext3');
  reactiontext4 = main.cache.json.get('reactiontext4');
  calmreactiontext1 = main.cache.json.get('calmreactiontext1');
  massagereactiontext = main.cache.json.get('massagereactiontext');
  massagereactiontext2 = main.cache.json.get('massagereactiontext2');
  massagereactiontext3 = main.cache.json.get('massagereactiontext3');
  idletext1 = main.cache.json.get('idletext1');
  idletext2 = main.cache.json.get('idletext2');
  idletext3 = main.cache.json.get('idletext3');
  idletext4 = main.cache.json.get('idletext4');
  idletext5 = main.cache.json.get('idletext5');
  massageidletext = main.cache.json.get('massageidletext');
  starttext = main.cache.json.get('starttext');
  toetiedtext = main.cache.json.get('toetiedtext');
  releasetoetext = main.cache.json.get('releasetoetext');
  oiledtext = main.cache.json.get('oiledtext');
  oiledremovetext = main.cache.json.get('oiledremovetext');
  blindfoldontext = main.cache.json.get('blindfoldontext');
  blindfoldofftext = main.cache.json.get('blindfoldofftext');
  gaggedtext = main.cache.json.get('gaggedtext');
  ungaggedtext = main.cache.json.get('ungaggedtext');
  usetoothbrushtext = main.cache.json.get('usetoothbrushtext');
}