const express = require('express')
const router = express.Router()
const { handleError } = require('../common/apiError')
const { authMiddleware } = require('../common/authMiddleware')
const {
  getTables, getTable, createTable, deleteTable,
  inviteMember, respondToInvitation, selectSheet,
  addOaaSheet, removeOaaSheet, addCompanionSheet,
  requestSheet, approveSheetRequest,
  kickMember, leaveTable,
  getTableSheet, getAbsorbTargets, getAbsorbTargetsForSheet, assistSheetForSheet,
  requestInitiative, submitInitiativeRoll, startInitiativeTiebreaker,
  publishInitiativeOrder, advanceInitiativeTurn, reverseInitiativeTurn, setInitiativeRollOaa, setSheetInitiativeRoll, clearInitiative,
  endFightForTable, shortRestForTable, longRestForTable, resetTurnsForTable,
  setCombatRole,
  oaaSheetCombatUpdate,
  watchAnyInitiativeTurn,
  setMarket, closeMarket, buyFromMarket,
  grantCredits, transferCredits,
  submitExtraSheetInitiativeRoll, removeExtraSheet,
} = require('../controllers/tables')

router.get('/', authMiddleware, handleError(req => getTables(req.tokenBody.id)))

router.post('/', authMiddleware, handleError(req => createTable(req.tokenBody.id, req.body)))

// Must be before /:id to avoid Express matching literal paths as table IDs
router.get('/for-sheet/:sheetId/absorb-targets', authMiddleware, handleError(req =>
  getAbsorbTargetsForSheet(req.tokenBody.id, req.params.sheetId)
))

router.post('/for-sheet/:sheetId/assist', authMiddleware, handleError(req =>
  assistSheetForSheet(req.tokenBody.id, req.params.sheetId, req.body.targetSheetId, req.body)
))

// Long-poll: holds the response open until a turn advances or 28 s timeout
router.get('/initiative/watch', authMiddleware, (req, res) => {
  try { watchAnyInitiativeTurn(req.tokenBody.id, res, req.query.since) }
  catch (err) { if (!res.headersSent) res.status(500).json({ error: 'Watch failed' }) }
})

router.get('/:id', authMiddleware, handleError(req => getTable(req.tokenBody.id, req.params.id)))

router.delete('/:id', authMiddleware, handleError(req => deleteTable(req.tokenBody.id, req.params.id)))

router.post('/:id/invite', authMiddleware, handleError(req =>
  inviteMember(req.tokenBody.id, req.params.id, req.body.username)
))

router.post('/:id/respond', authMiddleware, handleError(req =>
  respondToInvitation(req.tokenBody.id, req.params.id, req.body.accept)
))

router.post('/:id/select-sheet', authMiddleware, handleError(req =>
  selectSheet(req.tokenBody.id, req.params.id, req.body.sheetId)
))

router.post('/:id/oaa-sheets', authMiddleware, handleError(req =>
  addOaaSheet(req.tokenBody.id, req.params.id, req.body.sheetId)
))

router.delete('/:id/oaa-sheets/:sheetId', authMiddleware, handleError(req =>
  removeOaaSheet(req.tokenBody.id, req.params.id, req.params.sheetId)
))

router.post('/:id/companion-sheets', authMiddleware, handleError(req =>
  addCompanionSheet(req.tokenBody.id, req.params.id, req.body.sheetId)
))

router.post('/:id/request-sheet', authMiddleware, handleError(req =>
  requestSheet(req.tokenBody.id, req.params.id, req.body.sheetId, req.body.kind)
))

router.delete('/:id/members/:userId/extra-sheets/:sheetId', authMiddleware, handleError(req =>
  removeExtraSheet(req.tokenBody.id, req.params.id, req.params.userId, req.params.sheetId)
))

router.post('/:id/initiative/extra-sheet-roll', authMiddleware, handleError(req =>
  submitExtraSheetInitiativeRoll(req.tokenBody.id, req.params.id, req.body.sheetId, req.body.total, req.body.isSpeedster)
))

router.post('/:id/approve-sheet', authMiddleware, handleError(req =>
  approveSheetRequest(req.tokenBody.id, req.params.id, req.body.memberId, req.body.sheetId, req.body.approve)
))

router.post('/:id/leave', authMiddleware, handleError(req =>
  leaveTable(req.tokenBody.id, req.params.id)
))

router.delete('/:id/members/:userId', authMiddleware, handleError(req =>
  kickMember(req.tokenBody.id, req.params.id, req.params.userId)
))

router.get('/:id/sheets/:sheetId', authMiddleware, handleError(req =>
  getTableSheet(req.tokenBody.id, req.params.id, req.params.sheetId)
))

router.get('/:id/absorb-targets', authMiddleware, handleError(req =>
  getAbsorbTargets(req.tokenBody.id, req.params.id)
))

// ── Initiative ────────────────────────────────────────────────────────────────

router.post('/:id/initiative/request', authMiddleware, handleError(req =>
  requestInitiative(req.tokenBody.id, req.params.id)
))

router.post('/:id/initiative/roll', authMiddleware, handleError(req =>
  submitInitiativeRoll(req.tokenBody.id, req.params.id, req.body.total, req.body.isSpeedster, req.body.isTiebreaker)
))

router.post('/:id/initiative/tiebreaker', authMiddleware, handleError(req =>
  startInitiativeTiebreaker(req.tokenBody.id, req.params.id, req.body.userIds)
))

router.post('/:id/initiative/order', authMiddleware, handleError(req =>
  publishInitiativeOrder(req.tokenBody.id, req.params.id, req.body.order)
))

router.post('/:id/initiative/next-turn', authMiddleware, handleError(req =>
  advanceInitiativeTurn(req.tokenBody.id, req.params.id)
))

router.post('/:id/initiative/previous-turn', authMiddleware, handleError(req =>
  reverseInitiativeTurn(req.tokenBody.id, req.params.id)
))

router.post('/:id/initiative/set-roll', authMiddleware, handleError(req =>
  setInitiativeRollOaa(req.tokenBody.id, req.params.id, req.body.userId, req.body.total)
))

router.post('/:id/initiative/sheet-roll', authMiddleware, handleError(req =>
  setSheetInitiativeRoll(req.tokenBody.id, req.params.id, req.body.sheetId, req.body.total, req.body.isSpeedster)
))

router.post('/:id/initiative/clear', authMiddleware, handleError(req =>
  clearInitiative(req.tokenBody.id, req.params.id)
))

router.post('/:id/end-fight', authMiddleware, handleError(req =>
  endFightForTable(req.tokenBody.id, req.params.id)
))

router.post('/:id/short-rest', authMiddleware, handleError(req =>
  shortRestForTable(req.tokenBody.id, req.params.id)
))

router.post('/:id/long-rest', authMiddleware, handleError(req =>
  longRestForTable(req.tokenBody.id, req.params.id)
))

router.post('/:id/reset-turns', authMiddleware, handleError(req =>
  resetTurnsForTable(req.tokenBody.id, req.params.id)
))

router.patch('/:id/sheets/:sheetId/combat', authMiddleware, handleError(req =>
  oaaSheetCombatUpdate(req.tokenBody.id, req.params.id, req.params.sheetId, req.body)
))

router.post('/:id/sheets/:sheetId/combat-role', authMiddleware, handleError(req =>
  setCombatRole(req.tokenBody.id, req.params.id, req.params.sheetId, req.body.role)
))

// ── Markets & S.H.I.E.L.D. Credits ───────────────────────────────────────────

router.post('/:id/markets/:marketKey', authMiddleware, handleError(req =>
  setMarket(req.tokenBody.id, req.params.id, req.params.marketKey, req.body.slots)
))

router.delete('/:id/markets/:marketKey', authMiddleware, handleError(req =>
  closeMarket(req.tokenBody.id, req.params.id, req.params.marketKey)
))

router.post('/:id/markets/:marketKey/buy', authMiddleware, handleError(req =>
  buyFromMarket(req.tokenBody.id, req.params.id, req.params.marketKey, req.body.slotId, req.body.buyerSheetId)
))

router.post('/:id/credits/grant', authMiddleware, handleError(req =>
  grantCredits(req.tokenBody.id, req.params.id, req.body.sheetId, req.body.amount)
))

router.post('/:id/credits/transfer', authMiddleware, handleError(req =>
  transferCredits(req.tokenBody.id, req.params.id, req.body.fromSheetId, req.body.toSheetId, req.body.amount)
))

module.exports = router
