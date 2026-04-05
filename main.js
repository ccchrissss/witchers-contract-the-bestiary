// params: weaknesses (array of strings), bestiary (object)
// return: name of the monster (string)
// the monsters vulnerabilities must include all the weaknesses in the list
// if no creatures fits the description, return "Unknown monster"

// e.g.
// identifyMonster(["Samum", "Relict Oil"], bestiary)
// returns "Fiend"
// identifyMonster(["Relict Oil", "Dimeritium Bomb"], bestiary)
// returns "Leshen"

// loop through the bestiary
// check if object.values of bestiary includes every element from weaknesses array
// if true, return corresponding object.key

const bestiary = {
  "Griffin": ["Grapeshot", "Hybrid Oil", "Aard"],
  "Noonwraith": ["Yrden", "Moon Dust", "Specter Oil"],
  "Drowner": ["Igni", "Necrophage Oil"],
  "Leshen": ["Igni", "Relict Oil", "Dimeritium Bomb"],
  "Fiend": ["Samum", "Devil's Puffball", "Relict Oil"]
};

// console.log(Object.keys(bestiary).length)

function identifyMonster(weaknesses, bestiary) {


  let monsterName = 'Unknown monster'

  for (let i = 0; i < Object.keys(bestiary).length; i++) {

    weaknesses.every( e => Object.values(bestiary)[i].includes(e) ) ? monsterName = Object.keys(bestiary)[i] : ""
  }

  return monsterName
}

console.log(identifyMonster(["Grapeshot", "Hybrid Oil"], bestiary))
console.log(identifyMonster(["Igni", "Necrophage Oil"], bestiary))
console.log(identifyMonster(["Igni", "Bananas"], bestiary))