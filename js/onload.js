function resize() {
  $('body').height(window.screen.height);
  $('body').width(1.466667 * window.screen.height);
}

function removeLoadScreen() {
  $('.menuButton').not('#teaseToolButtons > .menuButton').css({'visibility': 'visible'});
  $('#tickleToolButtons').css({'visibility': 'visible'});
  $('#outfitButtons').css({'visibility': 'visible'});
  $('#title').css({'visibility': 'visible'});
  $('#loadScreen').remove();
}

function sizeButtons() {
  var bodyWidth = $('body').width();
  var bodyHeight = $('body').height();
  var scaledFontSize = .025 * bodyHeight;
  $('.menuButton').width(.08 * bodyHeight);
  $('.menuButton').height(.08 * bodyHeight);
  $('#modeButton').width(.2 * bodyHeight);
  $('#modeButton').height(.05 * bodyHeight);
  $('#speechButton').width(.2 * bodyHeight);
  $('#speechButton').height(.05 * bodyHeight);
  $('.menuButton').css({'font-size': scaledFontSize + 'px'});
  var margin = (($(window).width() - bodyWidth)) / 2;
  var leftOffset = bodyWidth + (1.5 * margin) - (.2 * bodyHeight);
  $('#modeButton').css({'top': .03 * bodyHeight, 'left': leftOffset + 10});
  $('#modeButton').css('transform', 'translateX(-25%)');
  $('#speechButton').css({'top': .11 * bodyHeight, 'left': leftOffset + 10});
  $('#speechButton').css('transform', 'translateX(-25%)');
  $('#tickleToolButtons, #teaseToolButtons').css({'top': .2 * bodyHeight, 'left': leftOffset});
  $('#tickleToolButtons, #teaseToolButtons').css({'font-size': scaledFontSize + 'px'});
  $('.toolIcon').width(.07 * bodyHeight);
  $('.toolIcon').height(.07 * bodyHeight);

  $('#outfitButtons').css({'top': .25 * bodyHeight, 'right': leftOffset});
  $('#outfitButtons').css({'font-size': scaledFontSize + 'px'});

  $('#name').css({'font-size': .075 * bodyHeight + 'px'});
  $('#version').css({'font-size': .02 * bodyHeight + 'px'});
  $('#moreInfo').css({'font-size': .015 * bodyHeight + 'px'});
  $('#infoButton').width(.02 * bodyHeight + 'px');
  $('#infoButton').height(.02 * bodyHeight + 'px');
  $('#infoButton').css({'font-size': .015 * bodyHeight + 'px'});
}

function toggleInfo() {
  if ($('#moreInfo').css('visibility') === 'visible') {
    $('#moreInfo').css({'visibility': 'hidden'});
  }
  else {
    $('#moreInfo').css({'visibility': 'visible'});
  }
}

$(document).ready(resize);

$(window).on( 'orientationchange', () => {
  resize();
  sizeButtons();
});

$(window).resize(() => {
  resize();
  sizeButtons();
});
