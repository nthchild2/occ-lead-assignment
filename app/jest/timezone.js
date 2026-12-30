// Dates are shown in the phone's time zone, so the tests fix one: snapshots must not depend on where they run.
module.exports = () => {
  process.env.TZ = 'America/Mexico_City'
}
