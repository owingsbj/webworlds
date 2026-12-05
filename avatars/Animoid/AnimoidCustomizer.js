// The Animoid avatar has no true customizations.  This is here to allow it to be seen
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
ground.position.z = -1;
ground.textureTop = new Texture("moss", 0.005, 0.005);
world.addObject(ground);

// Action to make the avatar walk, run, etc
function animate() {
	var s = select("Select animation", ["walk", "run", "tread", "swim", "fall", "stop"],
		["../animal_walking.png", "../animal_sprinting.png", "../animal_swimming.png", "../animal_swimming.png", "../animal_falling.png", "../animal_still.png"]
	);
	if (s != null) {
		if (s == 0) {
			avatar.startAnimation("walking", 1, 1);
		} else if (s == 1) {
			avatar.startAnimation("running", 1, 1);
		} else if (s == 2) {
			avatar.startAnimation("treading", 1, 1);
		} else if (s == 3) {
			avatar.startAnimation("swimming", 1, 1);
		} else if (s == 4) {
			avatar.startAnimation("falling", 1, 1);
		} else {
			avatar.stopAnimation();
		}
	}
}

world.actions = [
	quitAction,
	viewAction,
	new Action("Animate", animate)
];
