function createAssets(game) {
  upperContainer = game.add.container(560, 275);
  upper = game.add.sprite(0, 0, 'kuri_base').setScale(0.735);
  mouth = game.add.sprite(0, -8, 'idle1_mouth').setScale(0.735);
  eyes = game.add.sprite(0, -8, 'idle1_eyes').setScale(0.735);
  nose = game.add.sprite(0, -8, 'kuri_nose').setScale(0.735);
  annoyed = game.add.sprite(-60, -100, 'annoyed').setScale(0.735);

  upperContainer.add(upper);
  upperContainer.add(mouth);
  upperContainer.add(eyes);
  upperContainer.add(nose);
  upperContainer.add(annoyed);
  annoyed.visible = false;

  textbox = game.add.image(555, 40, 'textbox');
  textboxTriangle = game.add.image(555, 76.5, 'textboxtriangle').setScale(.75);
  stockTiesLeft = game.add.image(413, 510, 'stockTiesLeft');
  stockTiesRight = game.add.image(707, 510, 'stockTiesRight');
  stockTiesLeft.visible = false;
  stockTiesRight.visible = false;
  game.add.image(560, 580, 'stocks').setScale(1.1);
  leftFoot = game.add.sprite(410, 550, 'leftFoot', 0);
  rightFoot = game.add.sprite(710, 550, 'rightFoot', 0);

  teasetext = game.cache.json.get('teasetext');
  teasetext2 = game.cache.json.get('teasetext2');
  teasetext3 = game.cache.json.get('teasetext3');
  massageteasetext = game.cache.json.get('massageteasetext');
  tiredtext = game.cache.json.get('tiredtext');
  tiredtext2 = game.cache.json.get('tiredtext2');
  laughtext1 = game.cache.json.get('laughtext1');
  laughtext2 = game.cache.json.get('laughtext2');
  laughtext3 = game.cache.json.get('laughtext3');
  laughtext4 = game.cache.json.get('laughtext4');
  massagetext = game.cache.json.get('massagetext');
  reactiontext1 = game.cache.json.get('reactiontext1');
  reactiontext2 = game.cache.json.get('reactiontext2');
  reactiontext3 = game.cache.json.get('reactiontext3');
  reactiontext4 = game.cache.json.get('reactiontext4');
  calmreactiontext1 = game.cache.json.get('calmreactiontext1');
  massagereactiontext = game.cache.json.get('massagereactiontext');
  massagereactiontext2 = game.cache.json.get('massagereactiontext2');
  massagereactiontext3 = game.cache.json.get('massagereactiontext3');
  idletext1 = game.cache.json.get('idletext1');
  idletext2 = game.cache.json.get('idletext2');
  idletext3 = game.cache.json.get('idletext3');
  idletext4 = game.cache.json.get('idletext4');
  massageidletext = game.cache.json.get('massageidletext');
  starttext = game.cache.json.get('starttext');
  toetiedtext = game.cache.json.get('toetiedtext');
  releasetoetext = game.cache.json.get('releasetoetext');
  oiledtext = game.cache.json.get('oiledtext');
  oiledremovetext = game.cache.json.get('oiledremovetext');
  usetoothbrushtext = game.cache.json.get('usetoothbrushtext');
}