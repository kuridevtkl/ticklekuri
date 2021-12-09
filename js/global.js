//Feet sprite declaration and rotate point
var leftFoot;
var rightFoot;
var leftCenter = {x: 410, y: 650};
var rightCenter = {x: 710, y: 650};
var stockTiesLeft;
var stockTiesRight;

//Upperbody sprite declaration and rotate point
var upper;
var mouth;
var eyes;
var nose;
var upperContainer;
var upperCenter = {x: 560, y: 475};
var idleUpperSet = true;
var canBlink = false;
var idleAnimPlaying = false;
var teaseAnimPlaying = false;
var willBreatheTransition = false;
var wasTired = false;
var toolReaction = false;

//Mode conditional
var mode = 'tickle';
var tool = 'hands';
var selectedTool = 'hands';
var toetied = false;
var oiled = false;
var toggleButton;
var wasMassaged = false;
var wasTeased = false;
var textSet = false;
var tickleState1 = false;
var tickleState2 = false;
var tickleState3 = false;
var broken = false;

//Tickling event conditionals
var leftTickled = false;
var rightTickled = false;
var givenBreak = true;
var footAnimPlaying = false;
var breatheAnimPlaying = false;
var laughAnimPlaying = false;
var breakTimer;

//Tickled feet movement conditionals and timer
var footRotationDirection = {bool: true};
var footCollided = {bool: false};
var footRotateTimer;
var collideTimer;
var holdTimer;

//Reaction timer and conditionals
var reactionTimer;
var teaseTimer;
var breatheTimer;
var teaseTimerSet = true;
var reactionTimerSet = true;

//Idle feet movement and breathing timer
var idleTimer;
var idleDirectionTimer;
var leftFootIdleDirection = {bool: true};
var rightFootIdleDirection = {bool: false};
var idleDirection = {bool: true};
var idleCollided = {bool: false};
var currAngle;
var still = false;

//Upperbody movement conditionals and timer
var shakeDirection = {bool: true};
var shakeCollided = {bool: false};
var shakeTimer;
var shakeCollideTimer;

//Speech text
var speech;
var idleSpeechTimer;
var idleSpeechTimerSet = true;
var idleSpeechTimerParameters1;
var idleSpeechTimerParameters2;
var currQuote;
var speechPause = false;
var textbox;
var textboxTriangle;
var laughTimer;
var laughTimerSet = false;
var laughTimerParameters;
var currLaugh;
var currBreathe;

//Variables to store speech arrays
var laughtext1;
var laughtext2;
var laughtext3;
var laughtext4;
var massagetext;
var reactiontext1;
var reactiontext2;
var reactiontext3;
var reactiontext4;
var calmreactiontext1;
var massagereactiontext;
var massagereactiontext2;
var massagereactiontext3;
var teasetext;
var teasetext2;
var teasetext3;
var massageteasetext;
var tiredtext;
var tiredtext2;
var idletext1;
var idletext2;
var idletext3;
var idletext4;
var massageidletext;
var starttext;
var toetiedtext;

//Desperation and pleasure score
var desperation = 0;
var pleasure = 0;
var maxDesperation = 0;
var minDesperation = 0;

//Mouse coordinates
var x1, y1, x2, y2, dx, dy;

var screenHeight = window.screen.height;
var screenWidth = window.screen.width;
