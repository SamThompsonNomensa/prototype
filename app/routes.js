//
// For guidance on how to create routes see:
// https://prototype-kit.service.gov.uk/docs/create-routes
//

const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

// Add your routes here

// Homepage
router.get('/', (req, res) => {
  res.render('index')
})

// Service selection
router.post('/select-service', (req, res) => {
  const service = req.session.data['service']
  if (service === 'passport') {
    res.redirect('/passport/track')
  } else if (service === 'benefits') {
    res.redirect('/benefits/track')
  } else if (service === 'driving-licence') {
    res.redirect('/driving-licence/track')
  } else {
    res.redirect('/select-service')
  }
})

// Passport tracking
router.get('/passport/track', (req, res) => {
  res.render('passport/track')
})

router.post('/passport/track', (req, res) => {
  const reference = req.session.data['reference']
  if (reference === 'PEX123456789') {
    res.redirect('/passport/status-processing')
  } else if (reference === 'POD987654321') {
    res.redirect('/passport/status-approved')
  } else {
    res.redirect('/passport/not-found')
  }
})

// Passport status pages
router.get('/passport/status-processing', (req, res) => {
  res.render('passport/status-processing')
})

router.get('/passport/status-approved', (req, res) => {
  res.render('passport/status-approved')
})

router.get('/passport/not-found', (req, res) => {
  res.render('passport/not-found')
})

// Benefits tracking
router.get('/benefits/track', (req, res) => {
  res.render('benefits/track')
})

router.post('/benefits/track', (req, res) => {
  const reference = req.session.data['reference']
  if (reference === 'BEN123456789') {
    res.redirect('/benefits/status-under-review')
  } else {
    res.redirect('/benefits/not-found')
  }
})

// Benefits status pages
router.get('/benefits/status-under-review', (req, res) => {
  res.render('benefits/status-under-review')
})

router.get('/benefits/not-found', (req, res) => {
  res.render('benefits/not-found')
})

// Driving licence tracking
router.get('/driving-licence/track', (req, res) => {
  res.render('driving-licence/track')
})

router.post('/driving-licence/track', (req, res) => {
  const reference = req.session.data['reference']
  if (reference === 'DL123456789') {
    res.redirect('/driving-licence/status-processing')
  } else {
    res.redirect('/driving-licence/not-found')
  }
})

// Driving licence status pages
router.get('/driving-licence/status-processing', (req, res) => {
  res.render('driving-licence/status-processing')
})

router.get('/driving-licence/not-found', (req, res) => {
  res.render('driving-licence/not-found')
})
