// Adds the 4 Secret Heroes (Dark Dimension campaign) to the database.
// They use the "secret" character type, so they never show up in /heroes, /villains
// or /all-characters — only on the hidden /secret-heroes page.
//
// Run from the backend folder:   node scripts/addSecretHeroes.js "<site connection string>"
// Safe to run more than once: characters that already exist (by name) are skipped.

require('dotenv').config()
const mongoose = require('mongoose')
const { ObjectId } = mongoose.Types

const ZERO_SKILLS = {
  acrobatics: 0, accuracy: 0, athletics: 0, aerialPiloting: 0, bikePiloting: 0,
  heavyEquipmentPiloting: 0, lockpicking: 0, meleeWeapons: 0, motorVehiclePiloting: 0,
  pickpocket: 0, rangedWeapons: 0, stealth: 0, throw: 0, underwater: 0, waterPiloting: 0,
  animalHandling: 0, deception: 0, espionage: 0, etiquette: 0, explosives: 0, firstAid: 0,
  firearms: 0, electronicsKnowledge: 0, historyKnowledge: 0, intimidation: 0, intuition: 0,
  investigation: 0, marksman: 0, mechanic: 0, medicine: 0, naturalSciencesKnowledge: 0,
  persuasion: 0, religion: 0, softwareKnowledge: 0, survivalist: 0, tracking: 0
}

const ZERO_SPECIAL = {
  willpower: 0, bodyStretching: 0, enviromentalAwareness: 0, flight: 0, magic: 0,
  chiControl: 0, magnetism: 0, telepathy: 0, pyrokinesis: 0, electrokinesis: 0,
  cryokinesis: 0, gravitokinesis: 0, hydrokinesis: 0, aerokinesis: 0, seismokinesis: 0,
  terrakinesis: 0, thermokinesis: 0, powerCosmic: 0, spiritualAffinity: 0,
  weatherControl: 0, wallCrawling: 0, special1: 0, special2: 0, special3: 0, special4: 0
}

const HEROES = [
  {
    name: 'Chakkal the Unshaken',
    alterego: 'Chakkal',
    hard: '2',
    order: 1001,
    description: 'Dragonborn Paladin. A towering, scaled paladin of the Shrouded Realm, a pocket dimension sealed against the Dark Dimension by an ancient ward that Dormammu himself cannot cross. Chakkal is not clever, but his heart is as unbreakable as his shield: he would die for the common folk of the Realm, and he openly distrusts the Council that rules it. When strange omens begin falling from the sky, he is the first to sound the alarm — and the easiest one for whispering voices to lead astray.',
    stats: { hp: 95, speed: 30, defense: 18, energyprojection: 4, strength: 7, intelligence: 1, durability: 6, agility: 3, wisdom: 3, power: 6, melee: 3, perception: 2, charisma: 4, luck: 3 },
    skills: { meleeWeapons: 8, athletics: 7, religion: 6, intimidation: 6, accuracy: 4, intuition: 3, persuasion: 2 },
    specialSkills: { spiritualAffinity: 5, magic: 3, willpower: 4, pyrokinesis: 3 },
    abilities: [
      'Shield of the People: When an ally or civilian within 10 ft. is attacked, Chakkal can use his reaction to take the hit in their place. While protecting innocents, he has advantage on saves against fear and mind control.',
      'Draconic Breath: Once per short rest, as an action, Chakkal exhales a 15 ft. cone of holy fire. Enemies in the area must save to 14 Agility or take 3d6 fire damage (half on a success).',
      'Dragon Scales: Chakkal is resistant to fire damage and immune to the Burned status effect.'
    ],
    weaknesses: [
      'Not the Sharpest Blade: Chakkal takes -2 on all checks to see through lies, illusions and traps. He believes most of what he is told, especially if it comes from someone who claims to want what is best for the people.'
    ]
  },
  {
    name: 'Hennara Pennith',
    alterego: 'Hennara',
    hard: '3.5',
    order: 1002,
    description: 'Human Wizard. A brilliant scholar of the Shrouded Realm who spends her days in heated debates in plazas and taverns about the fate of the Realm and the worlds beyond the ward. Hennara despises the ruling Council and is certain she would govern far better — a conviction that makes her a natural voice for change, and a perfect instrument for anyone who knows how to flatter her genius.',
    stats: { hp: 55, speed: 30, defense: 12, energyprojection: 6, strength: 2, intelligence: 7, durability: 2, agility: 3, wisdom: 4, power: 5, melee: 3, perception: 5, charisma: 5, luck: 2 },
    skills: { persuasion: 7, accuracy: 5, intuition: 5, religion: 4, historyKnowledge: 6, investigation: 5, athletics: 1, meleeWeapons: 1 },
    specialSkills: { magic: 9, spiritualAffinity: 4, enviromentalAwareness: 4 },
    abilities: [
      'Analyze the Argument: As a bonus action, Hennara studies one enemy and reveals one of its weaknesses or resistances. All allies gain +2 Accuracy against that target for 1 round.',
      'Human Versatility: Once per long rest, Hennara can reroll any failed skill check and keep the new result.'
    ],
    weaknesses: [
      "Can't Let It Go: When someone contradicts or insults Hennara's ideas, she must save to 12 Wisdom. On a failure, she spends her next turn arguing instead of acting."
    ]
  },
  {
    name: 'Turak Lurion',
    alterego: 'Turak',
    hard: '3',
    order: 1003,
    description: "Tiefling Warlock. The brightest star of every celebration in the Shrouded Realm. Turak is a horned, silver-tongued warlock bound to a patron from beyond the ward, and his charm opens every door in the Realm. He always knows the latest rumor before anyone else — if something strange is happening, the whole Realm will know about it by morning, because Turak told them. Nobody has ever asked who his patron really is.",
    stats: { hp: 60, speed: 35, defense: 13, energyprojection: 5, strength: 2, intelligence: 4, durability: 3, agility: 5, wisdom: 3, power: 5, melee: 3, perception: 5, charisma: 7, luck: 3 },
    skills: { persuasion: 8, intuition: 6, deception: 5, etiquette: 5, acrobatics: 4, accuracy: 4, firstAid: 3 },
    specialSkills: { magic: 7, spiritualAffinity: 6, pyrokinesis: 3, enviromentalAwareness: 3 },
    abilities: [
      'Life of the Party: Radial support (Action, 15 ft.). Turak channels his patron\'s power into the crowd: all allies in range recover 2d6 HP, plus Turak\'s Charisma if they are in high spirits.',
      'Heard It Through the Grapevine: Once per session, Turak knows one rumor or secret about any NPC.',
      'Infernal Legacy: Turak is resistant to fire damage and can see in magical darkness up to 60 ft.'
    ],
    weaknesses: [
      'Loose Lips: Whenever the party trusts Turak with a secret, he must save to 13 Wisdom. On a failure, the secret gets out.',
      "Patron's Debt: Once per session, the GM can call in a favor from Turak's patron. If Turak refuses, he loses access to Life of the Party until his next long rest."
    ]
  },
  {
    name: 'Dukarr Luxx',
    alterego: 'Dukarr',
    hard: '4',
    order: 1004,
    description: 'Elf Bard. Everyone in the Shrouded Realm agrees that Dukarr was born with more raw mystic talent than any bard in generations — when he plays, the ward itself hums along. Everyone also agrees he wastes it, drinking, smoking and singing with his friends at the tavern until dawn. Yet when the dice fall his way, the magic in his songs is enough to shake the Realm.',
    stats: { hp: 60, speed: 30, defense: 12, energyprojection: 6, strength: 2, intelligence: 3, durability: 4, agility: 4, wisdom: 2, power: 7, melee: 2, perception: 3, charisma: 6, luck: 6 },
    skills: { persuasion: 6, deception: 4, intuition: 4, acrobatics: 3, intimidation: 2, accuracy: 3, athletics: 1 },
    specialSkills: { spiritualAffinity: 8, magic: 6 },
    abilities: [
      'Liquid Courage: While Drunk, Dukarr gains +2 Power and +2 Charisma, but takes -2 Accuracy.',
      'Untapped Potential: Once per combat, Dukarr rolls Luck. On a high roll, his next song deals double damage or doubles its healing.',
      'Fey Ancestry: Dukarr has advantage on saves against being Charmed and cannot be put to Sleep by magic.'
    ],
    weaknesses: [
      'Off-Key: On a natural 1, Dukarr\'s song backfires or turns into a random effect.',
      "Hangover: On any day he hasn't had a drink, Dukarr starts with -1 Speed and -1 Perception."
    ]
  }
]

;(async () => {
  // Pass the site's connection string as an argument, e.g.
  //   node scripts/addSecretHeroes.js "mongodb+srv://USER:PASS@cluster0.xxxx.mongodb.net/dbMarvel"
  // Falls back to DB_URI in .env.
  const uri = (process.argv[2] || process.env.DB_URI || '').trim()
  if (!uri) throw new Error('No connection string. Pass it as an argument or set DB_URI in .env')
  await mongoose.connect(uri)
  const db = mongoose.connection.db
  console.log(`Connected to ${uri.replace(/\/\/[^@]*@/, '//***@').split('?')[0]} (database: ${db.databaseName})`)
  const characters = db.collection('characters')
  const forms = db.collection('forms')
  const now = new Date()

  for (const hero of HEROES) {
    const existing = await characters.findOne({ name: hero.name })
    if (existing) {
      console.log(`- ${hero.name} already exists (${existing._id}), skipping`)
      continue
    }
    const characterId = new ObjectId()
    const formId = new ObjectId()

    await forms.insertOne({
      _id: formId,
      name: hero.name,
      image: '',
      stats: hero.stats,
      skills: { ...ZERO_SKILLS, ...hero.skills },
      specialSkills: { ...ZERO_SPECIAL, ...hero.specialSkills },
      abilities: hero.abilities,
      weaknesses: hero.weaknesses,
      progression: [],
      powers: [],
      types: ['normal'],
      character: characterId.toString(),
      inheritedAttributes: [],
      attributes: [],
      createdAt: now,
      updatedAt: now
    })

    await characters.insertOne({
      _id: characterId,
      name: hero.name,
      alterego: hero.alterego,
      description: hero.description,
      logo: '',
      image: '',
      types: ['secret'],
      forms: [],
      defaultForm: formId.toString(),
      hard: hero.hard,
      order: hero.order,
      abilities: [],
      powers: [],
      weaknesses: [],
      createdAt: now,
      updatedAt: now
    })

    console.log(`+ Added ${hero.name} (character ${characterId}, form ${formId})`)
  }

  await mongoose.disconnect()
  console.log('Done.')
})().catch(async (error) => {
  console.error('Failed:', error.message)
  await mongoose.disconnect()
  process.exit(1)
})
