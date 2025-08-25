
import express from 'express';
import {
    getClientByNip,
    createClient,
    getProgramByName,
    createLicense,
    getLicenseByKey,
    getLicensesByClientAndProgram
} from '../controllers/license.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = express.Router();

// Client routes
router.get('/clients/:nip', getClientByNip);
router.post('/clients', authMiddleware, createClient);

// Program routes
router.get('/programs/:name', getProgramByName);

// License routes
router.post('/licenses', authMiddleware, createLicense);
router.get('/licenses/client/:clientId/program/:programId', getLicensesByClientAndProgram);
router.get('/licenses/:licenseKey', getLicenseByKey);

export default router;