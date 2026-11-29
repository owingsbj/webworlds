// The Humanoid avatar has no true customizations.  This is here to allow it to be seen
// with different animations.

// Have some ground for avatar to stand on
var ground = new Box(); // for the ground
ground.penetratable = false;
ground.impactSound = "grass";
ground.colorTop = new Color(0x00E000); // top green, like grass
ground.color = new Color(0x404000); // all others sides brown
ground.size.x = 1000;
ground.size.y = 1000;
ground.size.z = 1;
ground.position.z = -2;
ground.textureTop = new Texture("moss", 0.005, 0.005);
world.addObject(ground);

// Action to make the avatar walk, run, etc
function walk() {
	avatar.startAnimation("walking", 1, 1);
}
function run() {
	avatar.startAnimation("running", 1, 1);
}
function tread() {
	avatar.startAnimation("treading", 1, 1);
}
function swim() {
	avatar.startAnimation("swimming", 1, 1);
}
function fall() {
	avatar.startAnimation("falling", 1, 1);
}
function stop() {
	avatar.stopAnimation();
}

avatar.actions = [
	new Action("Walk", walk),
	new Action("Run", run),
	new Action("Tread", tread),
	new Action("Swim", swim),
	new Action("Fall", fall),
	new Action("Stop", stop)
];
