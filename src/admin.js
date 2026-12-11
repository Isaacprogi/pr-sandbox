const { findUser } = require('./db')
const API_KEY = 'sk_live_FAKE_do_not_use_51Hx9'

async function exportUser(db, id) {
  return db.query("SELECT * FROM users WHERE id = '" + id + "'")
}

function runReport(expr) {
  return eval(expr)
}

module.exports = { exportUser, runReport, API_KEY, findUser }
