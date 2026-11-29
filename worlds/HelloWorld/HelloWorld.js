// HelloWorld -- a very simple world

// all that is needed is an object for the avatar to stand on
var ground = new Cylinder();
ground.vertices = 100;
ground.cutoutStart = 0.15;
ground.cutoutEnd = 0.95;
ground.size = new Vector(20, 20, 10);
ground.texture = new Texture("ice");
ground.texture.scaleX = 10;
ground.texture.scaleY = 10;
ground.texture.autoTile = true;
ground.pickable = true;
ground.fixed = true;
world.addObject(ground);

// and then the avatar should be placed on top of the object
avatar.position = new Vector(0, 0, 6);