# Government Service Tracking Prototype

This is a prototype demonstrating how citizens could track and manage the status of their applications for various government services in one unified interface.

## Overview

The prototype allows users to track applications for:
- Passport applications
- Benefit claims  
- Driving licence applications

## Features

- **Unified tracking interface** - Track multiple government services from one place
- **Real-time status updates** - See current status of applications
- **Clear progress indicators** - Understand what stage your application is at
- **Next steps guidance** - Know what to do next
- **Contact information** - Get help when needed

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm

### Installation

1. Navigate to the prototype directory:
   ```bash
   cd prototype
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and go to `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start the development server
- `npm run serve` - Start the production server
- `npm start` - Start the prototype kit

## Testing the Prototype

### Test References

The prototype includes test data for demonstration:

**Passport Applications:**
- `PEX123456789` - Shows processing status
- `POD987654321` - Shows approved status

**Benefit Claims:**
- `BEN123456789` - Shows under review status

**Driving Licence Applications:**
- `DL123456789` - Shows processing status

### User Journey

1. Start at the homepage (`/`)
2. Select the service you want to track
3. Enter a test reference number
4. View the application status and next steps

## Design System

This prototype uses the GOV.UK Design System components and follows government design principles:

- Clear, accessible language
- Consistent navigation
- Mobile-responsive design
- High contrast colors
- Keyboard navigation support

## File Structure

```
prototype/
├── app/
│   ├── assets/
│   │   ├── images/
│   │   ├── javascripts/
│   │   └── sass/
│   ├── data/
│   ├── routes/
│   └── views/
│       ├── includes/
│       ├── layouts/
│       ├── passport/
│       ├── benefits/
│       └── driving-licence/
├── package.json
├── manifest.yml
└── README.md
```

## Contributing

This is a prototype for demonstration purposes. If you want to contribute or suggest improvements:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This prototype is for demonstration purposes and follows the same licensing as the GOV.UK Prototype Kit.

## Related Links

- [GOV.UK Design System](https://design-system.service.gov.uk/)
- [GOV.UK Prototype Kit](https://prototype-kit.service.gov.uk/)
- [Track your passport application](https://www.gov.uk/track-passport-application)
- [Check your benefit payment](https://www.gov.uk/check-benefits-payment)
- [Check your driving licence](https://www.gov.uk/check-driving-licence)
