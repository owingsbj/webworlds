// Have some ground for egg avatar to stand on
var ground = new Box(); // for the ground
ground.penetratable = false;
ground.impactSound = "grass";
ground.colorTop = new Color(0x00E000); // top green, like grass
ground.color = new Color(0x404000); // all others sides brown
ground.size = new Vector(1000, 1000, 250);
ground.position = new Vector(0, 0, -126);
ground.textureTop = new Texture("moss", 0.005, 0.005);
world.addObject(ground);

var skins = {
    name: ["steve", "verne", "rick", "blue", "stick", "creep"],
    picture: ["steve.jpg", "verne.jpg", "rick.jpg", "blue.jpg", "stick.jpg", "creep.jpg"],
    slim: [true, false, true, true, false, false]
};

// Action to change the skin of the avatar
function changeSkin() {
	var s = select("Select a skin", skins.name, skins.picture);
	if (s != null) {
		avatarCustomization.setCustomProperty("skin", skins.name[s]+"_skin.png");
		avatarCustomization.setCustomProperty("slim", skins.slim[s]);
		// @ts-expect-error defined in Blockhead.js
		reskin();
	}
}

var rounded = false;

function roundShapes() {
    rounded = !rounded;
	avatarCustomization.setCustomProperty("rounded", rounded);
	var body = avatar.getChild("torso");
	if (body != null) {
		avatar.removeChild(body);
	}
	// @ts-expect-error defined in Blockhead.js
	buildAvatarBody();
	// @ts-expect-error defined in Blockhead.js
	reskin();
}

avatar.actions = [
	new Action("Skin", changeSkin),
	new Action("Round", roundShapes)
];

function animate() {
	var s = select("Select animation", ["walk", "run", "tread", "swim", "fall", "stop"],
		["../walking.png", "../running.png", "../treading.png", "../swimming.png", "../falling.png", "../still.png"]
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
