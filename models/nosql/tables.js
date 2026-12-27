const mongoose = require('mongoose')
const { ObjectId } = mongoose.Types

const TableSchema = new mongoose.Schema(
  {
    _id: { type: ObjectId, auto: true },
    name: { type: String, required: true },
    oaaId: { type: String, required: true },
    oaaUsername: { type: String, required: true },
    oaaSheetIds: [{ type: String }],
    members: [
      {
        userId: { type: String },
        username: { type: String },
        status: { type: String, enum: ['pending', 'accepted', 'declined'], default: 'pending' },
        sheetId: { type: String, default: null },
        // kind 'extra' = a request to add a second character alongside the primary one
        pendingSheets: [{ sheetId: String, sheetName: String, kind: { type: String, default: 'primary' } }],
        // Extra full characters this player controls at the same time as their primary sheet
        // (OAA-approved). Each one rolls its own initiative and takes its own turn.
        extraSheetIds: [{ type: String }],
        // Companion sheets the player summoned for their own primary sheet — auto-attached, no
        // OAA approval needed (unlike pendingSheets, which swaps the member's primary sheet).
        companionSheetIds: [{ type: String }],
      },
    ],
    // initiative: { status, rolls: { [userId]: { username, characterName, total, isSpeedster } },
    //               tiebreakerUserIds, tiebreakerRolls: { [userId]: number }, order }
    initiative: { type: mongoose.Schema.Types.Mixed, default: null },
    // combatRoles: { [sheetId]: 'Boss' | 'NPC' | 'Minion' } — persisted so any viewer (not just the
    // OAA's own browser) can tell a sheet's current combat role, e.g. to gate boss-form access.
    combatRoles: { type: mongoose.Schema.Types.Mixed, default: {} },
    // activeMarkets: { shield: Market|null, tinkerer: Market|null, emporium: Market|null, masque: Market|null }
    // Market = { slots: [{ id, slot, entryType, rarity, category, name, type?, skill?, effect?,
    //            basePrice, markupPercent?, price, stock }], activatedAt }
    // Generated client-side by the OAA (see src/pages/my-tables/marketGenerator.js) and stored
    // here as the shared, authoritative source of stock for every table participant's Buy action.
    activeMarkets: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true, versionKey: false }
)

module.exports = { tablesModel: mongoose.model('tables', TableSchema) }
