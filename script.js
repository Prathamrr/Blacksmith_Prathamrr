// inventory values
let inventory = {
  wood: 5,
  ore: 5,
  fireOn: false,
  weapons: 0,
  gold: 10
};

// display current state
function status() {
  console.log("---- status ----");
  console.log("wood:", inventory.wood);
  console.log("ore:", inventory.ore);
  console.log("weapons:", inventory.weapons);
  console.log("gold:", inventory.gold);
  console.log("fire:", inventory.fireOn ? "on" : "off");
  console.log("----------------");
}

// toggle fire state
function fire() {
  if (inventory.fireOn === false) {
  if (inventory.wood > 0) {
      inventory.wood = inventory.wood - 1;
      inventory.fireOn = true;
      console.log("fire is now lit");
    } else {
      console.log("no wood available");
    }
  } else {
    inventory.fireOn = false;
    console.log("fire turned off");
  }
  status();
}

// create weapon
function craft() {
  if (!inventory.fireOn) {
    console.log("fire is required");
    return;
  }

  if (inventory.wood >= 1 && inventory.ore >= 2) {
    inventory.wood--;
    inventory.ore -= 2;
    inventory.weapons++;
    console.log("weapon crafted");
  } else {
    console.log("insufficient resources");
  }
  status();
}

// sell weapon
function sell() {
  if (inventory.weapons > 0) {
    inventory.weapons--;
    inventory.gold += 10;
    console.log("weapon sold");
  } else {
    console.log("no weapons available");
  }
  status();
}

// purchase resources
function buy(resource) {

  if (resource === "wood") {

    if (inventory.gold >= 2) {
      inventory.gold -= 2;
      inventory.wood += 1;
      console.log("wood purchased");
    } else {
      console.log("not enough gold");
    }

  } else if (resource === "ore") {

    if (inventory.gold >= 3) {
      inventory.gold -= 3;
      inventory.ore += 1;
      console.log("ore purchased");
    } else {
      console.log("not enough gold");
    }

  } else {
    console.log("invalid option");
  }
  status();
}

// help menu
function help() {
  console.log("available commands:");
  console.log("fire()");
  console.log("craft()");
  console.log("sell()");
  console.log('buy("wood") or buy("ore")');
  console.log("status()");
}

// start
console.log("blacksmith simulator started");
help();
status();