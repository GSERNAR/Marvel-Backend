// Paste into Compass > MONGOSH (cluster0). Adds the spell tags the API can't save.
db = db.getSiblingDB('dbMarvel');
const tags = {
  '6b315825b0e3c00a84308c96': ['Magic Spell'],                 // Water Blast
  '6b315825b0e3c00a84308c98': ['Magic Spell', 'Earth'],        // Thorny Vines
  '6b315825b0e3c00a84308c9a': ['Magic Spell'],                 // Vipers of Valtorr
  '6b315825b0e3c00a84308c9c': ['Magic Spell'],                 // All Speak
  '6b315825b0e3c00a84308c9e': ['Magic Spell', 'Fire'],         // Flames of the Faltine
  '6b315825b0e3c00a84308ca0': ['Dark Magic Spell'],            // Maelstrom of Madness
  '6b315825b0e3c00a84308ca2': ['Magic Spell'],                 // Dispel Magic
  '6b315826b0e3c00a84308ca4': ['Light Magic Spell'],           // Zone of Truth
  '6b315826b0e3c00a84308ca6': ['Magic Spell'],                 // Counter Spell
  '6b315826b0e3c00a84308ca8': ['Dark Magic Spell'],            // Poison Cloud
  '6b315826b0e3c00a84308caa': ['Magic Spell'],                 // Crystals of Cyndriarr
  '6b315826b0e3c00a84308cac': ['Light Magic Spell'],           // Sphere of Nirvalon
  '6b315826b0e3c00a84308cae': ['Light Magic Spell'],           // Hand of Hoggoth
  '6b315826b0e3c00a84308cb0': ['Magic Spell'],                 // Switcheroo
  '6a9452120f9bb2867aaa3c94': ['Magic Spell', 'Fire'],         // Fireball
  '6a9453cb0f9bb2867aaa3c96': ['Magic Spell'],                 // Ice Burst
  '6a9454640f9bb2867aaa3c98': ['Magic Spell', 'Lightning'],    // Thunderbolt
  '6a9490b60f9bb2867aaa3ca1': ['Magic Spell'],                 // Icy Tendrils of Ikthalon
  '697ebf00a5d805e681ef84b4': ['Magic Spell'],                 // The Power of the Gorgerell
  '6a9490040f9bb2867aaa3ca0': ['Magic Spell']                  // By the Power of the Ring
};
Object.entries(tags).forEach(([id, t]) => print(id + ': ' + db.powers.updateOne({ _id: ObjectId(id) }, { $set: { tags: t } }).modifiedCount));
