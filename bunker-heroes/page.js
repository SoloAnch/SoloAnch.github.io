// When the game is on Google Play, put its address between the quotes. Every button on the page then opens it.
const PLAY = "";

const ARENAS = [["Green Forest", "Tall trees, moss and birdsong. A gentle start.", 1, 8], ["Golden Desert", "Hot sand, dry rock and long views.", 9, 16], ["Frozen South", "Snow, blue ice and a ship that never got home.", 17, 24], ["Autumn Woods", "Red and gold leaves over old stone walls.", 25, 32], ["Coral Coast", "White sand and warm sea. They land by boat here.", 33, 40], ["Concrete City", "Streets, roofs and traffic. Fight from the rooftops.", 41, 58], ["Red Canyon", "High red cliffs and narrow roads.", 59, 76], ["Fire Mountain", "Black rock, ash and rivers of lava.", 77, 94], ["Crystal Deep", "Glowing stones far under the ground.", 95, 99], ["Black Diamond", "The last stand, among black rock and diamonds.", 100, 100]];
const WEAPONS = [["gun", "Gun", "Fast and cheap. Hits ground and air.", 22.0, 235], ["arrow", "Arrows", "An arrow machine. Hits hard, shoots far, and needs no power.", 16.8, 285], ["sniper", "Sniper", "Reaches far and goes through armour.", 28.6, 480], ["missile", "Missiles", "Fires three at once at groups.", 7.2, 385], ["mine", "Mines", "Two for 25. Each one goes on the track and blows up under the first enemy to step on it.", 37.5, 78], ["guard", "Guards", "Light armour, light damage.", 19.8, 250], ["ranger", "Rangers", "Medium armour, medium damage.", 36.8, 275], ["commando", "Commandos", "Heavy armour, heavy damage.", 60, 260], ["patrol", "Drone", "Flies out from its pad and hunts.", 42.0, 360], ["acid", "Acid sprayer", "A heavy stream of acid. It burns everyone in its path, melts their armour for 5 seconds and leaves a pool on the road.", 20.2, 250], ["net", "Net gun", "Throws a net. Everyone under it is held for 2 seconds or more. Tanks tear free.", 3.1, 270], ["spike", "Spikes", "Goes on the road. Hurts and slows everyone who walks over it, and wrecks tyres. Wears out in the end.", 13.0, 52], ["flame", "Flame tower", "Burns everyone on the ground close to it.", 90, 195], ["laser", "Laser tower", "A steady beam that cuts through armour.", 115.0, 350], ["rail", "Rail gun", "The strongest gun of all. One shot goes through every enemy in a straight line.", 105.0, 520]];
const FOES = [["civ", "Rotting one", "The rotting ones were villagers once. They come in crowds.", 1], ["thug", "Raider", "Raiders carry long blades and hit your soldiers as they pass.", 2], ["runner", "Sprinter", "Sprinters get past slow weapons. Arrows and nets catch them well.", 3], ["bike", "Bone rider", "Bone riders are quick. Spikes on the road stop them hard.", 5], ["jumper", "Stalker", "Stalkers have such light feet that mines and spikes never feel them.", 7], ["wolf", "Dire wolf", "Orcs on dire wolves! The wolves bite as they pass, and the riders shoot from the saddle.", 7], ["rioter", "Shield orc", "Shield orcs hide behind scrap iron. Use strong shots, not many small ones.", 8], ["militia", "Orc hunter", "Orc hunters have shotguns. They shoot at your soldiers.", 10], ["drone", "Dread drone", "Dread drones fly over mines, spikes and fire.", 12], ["firebug", "Fire thrower", "Fire throwers burn your weapons. A burning weapon stops for a few seconds.", 14], ["tiger", "War tiger", "War tigers tear at your soldiers. When one falls, its rider gets up and fights on.", 15], ["car", "War truck", "War trucks drive fast. When one blows up, two orcs climb out.", 16], ["tank", "Bone tank", "Bone tanks are slow with heavy armour. Snipers, missiles and rail guns work best.", 17], ["trooper", "Orc soldier", "Orc soldiers have helmets, rifles and thicker skin.", 18], ["gunner", "Rocket orc", "Rocket orcs fire a rocket that knocks a weapon out for a few seconds.", 21], ["ghoul", "Pale one", "Pale ones have claws like knives. They are fast, and they come in packs.", 24], ["sergeant", "War chief", "War chiefs carry a red banner. Everyone near them runs faster. Take them out first.", 27], ["lionb", "Dread lion", "A dread lion! Its roar drives the horde on, and it can knock a weapon off its feet.", 28], ["heavy", "Iron orc", "Iron orcs carry steel doors. Small bullets barely hurt them.", 30], ["siege", "Giant bone tank", "A giant bone tank is coming. It counts as 3 if it gets in.", 31], ["burned", "Burning one", "Burning ones blow up when they fall. Kill them before they reach your soldiers. Fire does nothing to them.", 34], ["veteran", "Old butcher", "Old butchers have fought for a hundred years. They are tough, and they do not miss.", 41], ["brute", "Horned brute", "Horned brutes swing a war hammer. They can smash a weapon off its feet for a while.", 46], ["warlord", "Warlord", "The warlord himself. He counts as 3 if he gets in.", 50], ["elder", "Plague caller", "Plague callers curse your soldiers from very far away. Your soldiers must stay in cover.", 55], ["stitched", "Stitched giant", "Stitched giants heal themselves. Hit them hard and all together.", 60], ["colossus", "Heart of Dreadrot", "The Heart of Dreadrot, where the sickness began. It counts as 4 if it gets in.", 65], ["tigerk", "Tiger knight", "Dread knights in full iron ride the war tigers now. When the cat falls, the knight fights on.", 75], ["lionk", "Lion knight", "A dread knight on a black lion! Melt his iron with acid, then hit him with everything.", 85], ["god", "Dreadrot God", "The Dreadrot God, on a beast with three heads. He has three lives in one, and he counts as 5 if he gets in.", 90]];

const $ = (id) => document.getElementById(id);
for (const a of document.querySelectorAll("[data-play]")) {
  if (PLAY) { a.href = PLAY; a.textContent = "Get it on Google Play"; }
}
// one button of a group is chosen
function choose(box, b) { for (const x of box.querySelectorAll("button")) x.setAttribute("aria-pressed", x === b); }

ARENAS.forEach(([n, say, from, to], i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.innerHTML = `<img loading="lazy" src="img/arena${i}.webp" width="268" height="170" alt=""><span>${n}</span>`;
  b.onclick = () => {
    choose($("pins"), b);
    $("map").src = `img/map${i}.webp`;
    $("map").alt = `Painted map of ${n}`;
    $("mapn").textContent = n;
    $("mapt").textContent = `${from === to ? "Chapter " + from : "Chapters " + from + " to " + to}. ${say}`;
  };
  $("pins").append(b);
  if (i === 0) b.click();
});

const most = (k) => Math.max(...WEAPONS.map((w) => w[k]));
WEAPONS.forEach(([k, n, info, dps, reach], i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.innerHTML = `<img src="img/w_${k}.webp" width="308" height="238" alt="">${n}`;
  b.onclick = () => {
    choose($("shelf"), b);
    $("wi").src = `img/w_${k}.webp`;
    $("wn").textContent = n;
    $("wt").textContent = info;
    $("wd").style.width = 100 * Math.sqrt(dps / most(3)) + "%";
    $("wr").style.width = (100 * reach) / most(4) + "%";
  };
  $("shelf").append(b);
  if (i === 14) b.click();
});

for (const [k, n, say, ch] of FOES) {
  const li = document.createElement("li");
  const b = document.createElement("button");
  b.type = "button";
  b.innerHTML = `<img loading="lazy" src="img/foe_${k}.webp" width="256" height="256" alt="">${n}`;
  b.onclick = () => { choose($("foes"), b); $("fs").textContent = `First seen in chapter ${ch}. ${say}`; };
  li.append(b);
  $("foes").append(li);
}

const loop = document.querySelector(".loop"), still = document.querySelector(".still");
const show = () => { still.textContent = loop.paused ? "Play video" : "Pause video"; still.setAttribute("aria-pressed", loop.paused); };
still.onclick = () => { loop.paused ? loop.play() : loop.pause(); };
loop.onplay = loop.onpause = show;
if (matchMedia("(prefers-reduced-motion: reduce)").matches) { loop.autoplay = false; loop.pause(); show(); }
