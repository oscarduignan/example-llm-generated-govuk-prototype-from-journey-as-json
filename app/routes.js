//
// For guidance on how to create routes see:
// https://prototype-kit.service.gov.uk/docs/create-routes
//

const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

// Add your routes here

// Report technical problem form submission
router.post('/report-technical-problem', function (req, res) {
  res.redirect('/report-technical-problem/thanks')
})
