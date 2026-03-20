const express = require('express');
const cors = require('cors');
require('dotenv').config();

const eventRoutes = require('./routes/eventRoutes');
const userRoutes = require('./routes/userRoutes');
const ndisRoutes = require('./routes/ndisRoutes');
const locationAccessibilityRoutes = require('./routes/locationAccessibilityRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const legalContentRoutes = require('./routes/legalContentRoutes');
const companyEventsRoutes = require('./routes/companyEventsRoutes');
const webhookRoutes = require('./routes/webhookRoutes');
const userCanBookRoutes = require('./routes/userCabRoutes');
const inAppWebhookRoutes = require('./routes/inAppWebhookRoutes');

// =============Admin Routes==========================
const termsConditionsRoutes = require('./routes/admin/termsConditionsRoutes');
const privacyPolicyRoutes = require('./routes/admin/privacyPolicyRoutes');
const dashboardRoutes = require('./routes/admin/dashboardRoutes');
const userAdminRoutes = require('./routes/admin/userRoutes');
const cabTypeRoutes = require('./routes/admin/cabTypeRoutes');
const supportTicketRoutes = require('./routes/admin/supportTicketRoutes');


//================Driver API==============================

const driverRoutes = require('./routes/driverRoutes');

const app = express();

app.use(cors());

app.use('/v1', webhookRoutes);

app.use(express.json({ limit: '10mb' }));

app.use('/v1', inAppWebhookRoutes);

app.use('/v1', eventRoutes);
app.use('/v1', userRoutes);
app.use('/v1', ndisRoutes);
app.use('/v1', locationAccessibilityRoutes);
app.use('/v1', bookingRoutes);
app.use('/v1', legalContentRoutes);

app.use('/v1', userCanBookRoutes);

app.use('/v1', companyEventsRoutes);
// Serve images statically
app.use('/uploads', express.static(__dirname + '/uploads'));

//=====================Admin==============================
app.use('/v1/admin/terms-conditions', termsConditionsRoutes);
app.use('/v1/admin/privacy-policy', privacyPolicyRoutes);
app.use('/v1/admin/dashboard', dashboardRoutes);
app.use('/v1/admin/users', userAdminRoutes);
app.use('/v1/admin/cab-types', cabTypeRoutes);
app.use('/v1/admin/support-tickets', supportTicketRoutes);


//================Driver API==============================
app.use('/v1/driver', driverRoutes);



module.exports = app;
