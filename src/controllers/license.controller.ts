
import { Request, Response } from 'express';
import * as apiService from '../services/license.service';
import { CreateClientRequestBody, CreateLicenseRequestBody } from '../types';

export const getClientByNip = async (req: Request<{ nip: string }>, res: Response): Promise<Response> => {
    try {
        const { nip } = req.params;
        if (!nip) {
            return res.status(400).json({ error: 'NIP parameter is required.' });
        }
        const client = await apiService.getClientByNip(nip);
        if (!client) {
            return res.status(404).json({ error: 'Client not found.' });
        }
        return res.status(200).json(client);
    } catch (error: any) {
        console.error('Error in getClientByNip controller:', error);
        return res.status(500).json({ error: 'An internal server error occurred.' });
    }
};

export const createClient = async (req: Request<{}, {}, CreateClientRequestBody>, res: Response): Promise<Response> => {
    try {
        const body = req.body;
        if (!body.name || !body.email || !body.nip || !body.createdByName) {
            return res.status(400).json({ error: 'Missing required fields: name, email, nip, createdByName' });
        }
        const newClient = await apiService.createClient(body);
        return res.status(201).json(newClient);
    } catch (error: any) {
        if (error.message.includes('already exists')) {
            return res.status(409).json({ error: error.message });
        }
        console.error('Error in createClient controller:', error);
        return res.status(500).json({ error: 'An internal server error occurred.' });
    }
};

export const getProgramByName = async (req: Request<{ name: string }>, res: Response): Promise<Response> => {
    try {
        const { name } = req.params;
        if (!name) {
            return res.status(400).json({ error: 'Name parameter is required.' });
        }
        const program = await apiService.getProgramByName(name);
        if (!program) {
            return res.status(404).json({ error: 'Program not found.' });
        }
        return res.status(200).json(program);
    } catch (error: any) {
        console.error('Error in getProgramByName controller:', error);
        return res.status(500).json({ error: 'An internal server error occurred.' });
    }
};

export const createLicense = async (req: Request<{}, {}, CreateLicenseRequestBody>, res: Response): Promise<Response> => {
    try {
        const body = req.body;
        if (!body.programId || !body.clientId) {
            return res.status(400).json({ error: 'Missing required fields: programId, clientId' });
        }
        const newLicense = await apiService.createLicense(body);
        return res.status(201).json(newLicense);
    } catch (error: any) {
         if (error.message.includes('not found')) {
            return res.status(404).json({ error: error.message });
        }
        console.error('Error in createLicense controller:', error);
        return res.status(500).json({ error: 'An internal server error occurred.' });
    }
};

export const getLicenseByKey = async (req: Request<{ licenseKey: string }>, res: Response): Promise<Response> => {
    try {
        const { licenseKey } = req.params;
        if (!licenseKey) {
            return res.status(400).json({ error: 'licenseKey parameter is required.' });
        }
        const license = await apiService.getLicenseByKey(licenseKey);
        if (!license) {
            return res.status(404).json({ error: 'License not found.' });
        }
        return res.status(200).json(license);
    } catch (error: any) {
        console.error('Error in getLicenseByKey controller:', error);
        return res.status(500).json({ error: 'An internal server error occurred.' });
    }
};

export const getLicensesByClientAndProgram = async (req: Request<{ clientId: string, programId: string }>, res: Response): Promise<Response> => {
    try {
        const { clientId, programId } = req.params;
        if (!clientId || !programId) {
            return res.status(400).json({ error: 'Both clientId and programId parameters are required.' });
        }
        const licenses = await apiService.getLicensesByClientAndProgram(clientId, programId);
        if (!licenses || licenses.length === 0) {
            return res.status(404).json({ error: 'No licenses found for the specified client and program.' });
        }
        return res.status(200).json(licenses);
    } catch (error: any) {
        console.error('Error in getLicensesByClientAndProgram controller:', error);
        return res.status(500).json({ error: 'An internal server error occurred.' });
    }
};
