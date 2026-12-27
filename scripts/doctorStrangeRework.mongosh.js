// Paste into Compass > MONGOSH (cluster0). Doctor Strange rework: stats, weaknesses, HP per level,
// progression, and the Eye of Agamotto added to his equipables. Safe to run more than once.
db = db.getSiblingDB('dbMarvel');
const formId = '65230879cb4d281b89700005';
const eyeId = '6b315f02b0e3c00a84308d3b';
const q = { $or: [{ _id: formId }, { _id: ObjectId(formId) }] };
const res = db.forms.updateOne(q, {
  $set: {
    'stats.strength': 1,
    'stats.intelligence': 5,
    'specialSkills.flight': 3,
    hpperlevel: 4,
    weaknesses: [
      "Incantations and Gestures Dependency: Strange also depends on spoken incantations, mystical gesturing, and his arcane artifacts in his duties; likely these can be counted as weaknesses. Strange has been incapacitated various times by being gagged and bound, preventing him from uttering arcane invocations or performing mystic gestures. Strange can't use spells while Frozen, Petrified or Silenced. While grappled or if he is unable to use one of his hands his magic skill lowers by 2. If he is not able to use both of his hands he cannot cast any spells.",
      "Magic-Induced Physical Changes: A fact not known by many people is that the use of magic takes a physical toll on its user. Because of this Strange only gains 4 HP on level up instead of the usual 5.",
      "Vishanti Magic: Doctor's Strange Magic mystical capabilities come from his knowledge only. This kind of magic is harder to perform without a channeling object. Any lvl 1 or higher Spell casted without the use of a Scroll or a magical artifact will cost 1 extra PP, including his own powers."
    ],
    progression: [
      "Level 2: Doctor Strange can use the 'Master Book of Scrolls' ability of the Book of the Vishanti to create level 1 Scrolls by succeding on an Arcana check of 12.",
      "Level 4: Lvl 0 spell scrolls Doctor Strange uses don't get consumed.",
      "Level 6: Doctor Strange can use the 'Master Book of Scrolls' ability of the Book of the Vishanti to create level 2 Scrolls by succeeding on an Arcana check of 14. When creating lvl 1 Scrolls he can create up to 2 with the same check. Combo +1.",
      "Level 8: Doctor Strange's mastery with the By the Power of the Ring spell grows, now he can use it in battle in the same turn using only normal concentration but it can only open portals in the same battlefield.",
      "Level 10: Doctor Strange now gains access to the Eye of Agamotto in his basic equipment. He can now equip 2 magic equipment at the same time.",
      "Level 12: Doctor Strange can use the 'Master Book of Scrolls' ability of the Book of the Vishanti to create level 3 Scrolls by succeeding on an Arcana check of 16.",
      "Level 14: When using a Spell Scroll, Doctor Strange can decide to spend PP equal to that power level to avoid that scroll getting consumed. Combo +1.",
      "Level 16: Doctor Strange can use the 'Master Book of Scrolls' ability of the Book of the Vishanti to create level 4 Scrolls by succeeding on an Arcana check of 18.",
      "Level 18: Doctor Strange's aptitude with magical artifacts has grown, he can now have 3 magical equipment equipped at the same time.",
      "Level 20: Doctor Strange has complete mastery with the \u201cBy the Power of the Ring\u201d spell, he can now use it as a reaction to redirect an attack from one target to another."
    ]
  },
  $addToSet: { objects: eyeId }
});
print('Doctor Strange form updated: ' + res.modifiedCount);
