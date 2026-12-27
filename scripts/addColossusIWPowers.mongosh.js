// Paste into Compass > MONGOSH (cluster0). Adds the new level-2 powers to Colossus and Invisible Woman
// right after their other level-2 powers. Doesn't remove anything; safe to run twice.
db = db.getSiblingDB('dbMarvel');
const add = (formId, powerId, name) => {
  const q = { $or: [{ _id: formId }, { _id: ObjectId(formId) }], powers: { $ne: powerId } };
  print(name + ': ' + db.forms.updateOne(q, { $push: { powers: { $each: [powerId], $position: 5 } } }).modifiedCount);
};
add('6523087ecb4d281b8970005d', '6b315d15b0e3c00a84308d24', 'Colossus - Grappling Chokehold');
add('6523087bcb4d281b89700029', '6b315d3bb0e3c00a84308d31', 'Invisible Woman - Breathing Barrier');
