// Paste into Compass > MONGOSH (connected to cluster0). Adds the fields the API strips (hard, first, tags).
db = db.getSiblingDB('dbMarvel');
const formId = '6b0c8cf79400ce2e5da6fb84';
print(db.characters.updateOne({ name: 'Belasco' }, { $set: { hard: '4.5', first: 'Ka-Zar the Savage #11 (1982)' } }).modifiedCount + ' character updated');
const tags = {
  'Limbo Hellfire': ['Magic Spell', 'Fire'],
  'Stepping Discs': ['Magic Spell'],
  'Summon Limbo Demons': ['Dark Magic Spell'],
  'Demonic Corruption': ['Dark Magic Spell'],
  'Bloodstone Ritual': ['Dark Magic Spell'],
  "Limbo's Grasp": ['Dark Magic Spell'],
  'Wrath of the Elder Gods': ['Dark Magic Spell'],
  'Time Distortion': ['Dark Magic Spell'],
  'Gate of the Elder Gods': ['Dark Magic Spell']
};
Object.entries(tags).forEach(([name, t]) => print(name + ': ' + db.powers.updateOne({ name, form: formId }, { $set: { tags: t } }).modifiedCount));
