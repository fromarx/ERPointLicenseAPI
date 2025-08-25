import { RowDataPacket } from 'mysql2';
import pool from '../config/db';
import { CreateClientRequestBody, CreateLicenseRequestBody, Client, Program, License } from '../types';
import { randomUUID, randomBytes } from 'crypto';

/**
 * Generates a unique license key.
 */
const generateKey = () => randomBytes(16).toString('hex');

// == Client Services ==

/**
 * Retrieves a client by their NIP.
 */
export const getClientByNip = async (nip: string): Promise<Client | null> => {
    const [rows] = await pool.query<RowDataPacket[]>('SELECT * FROM clients WHERE nip = ?', [nip]);
    if (rows.length === 0) {
        return null;
    }
    return rows[0] as Client;
};

/**
 * Creates a new client. Throws an error if a client with the same email or NIP exists.
 */
export const createClient = async (data: CreateClientRequestBody): Promise<Client> => {
    const { name, email, nip, phone, address, createdByName } = data;
    const connection = await pool.getConnection();

    try {
        await connection.beginTransaction();

        const [existingClients] = await connection.query<RowDataPacket[]>('SELECT id FROM clients WHERE email = ? OR nip = ?', [email, nip]);
        if (existingClients.length > 0) {
            throw new Error('Client with this email or NIP already exists.');
        }

        const newClient: Client = {
            id: randomUUID(),
            name,
            email,
            nip: nip || null,
            phone: phone || null,
            address: address ? JSON.stringify(address) : null,
            status: 'active',
            createdByName,
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        await connection.query('INSERT INTO clients SET ?', newClient);
        await connection.commit();

        return newClient;

    } catch (error) {
        await connection.rollback();
        console.error('Client creation failed:', error);
        throw error;
    } finally {
        connection.release();
    }
};

// == Program Services ==

/**
 * Retrieves a program by its name.
 */
export const getProgramByName = async (name: string): Promise<Program | null> => {
    const [rows] = await pool.query<RowDataPacket[]>('SELECT * FROM programs WHERE name = ?', [name]);
    if (rows.length === 0) {
        return null;
    }
    return rows[0] as Program;
};

// == License Services ==

/**
 * Retrieves a license by its license key.
 */
export const getLicenseByKey = async (licenseKey: string): Promise<License | null> => {
    const [rows] = await pool.query<RowDataPacket[]>('SELECT * FROM licenses WHERE licenseKey = ?', [licenseKey]);
    if (rows.length === 0) {
        return null;
    }
    return rows[0] as License;
};

/**
 * Retrieves all licenses for a specific client and program.
 */
export const getLicensesByClientAndProgram = async (clientId: string, programId: string): Promise<License[]> => {
    const [rows] = await pool.query<RowDataPacket[]>('SELECT * FROM licenses WHERE clientId = ? AND programId = ?', [clientId, programId]);
    return rows as License[];
};


/**
 * Creates a new license. Validates the existence of the program and client.
 */
export const createLicense = async (data: CreateLicenseRequestBody): Promise<License> => {
    const { programId, clientId } = data;
    const connection = await pool.getConnection();

    try {
        await connection.beginTransaction();

        const [programs] = await connection.query<RowDataPacket[]>('SELECT name FROM programs WHERE id = ?', [programId]);
        if (programs.length === 0) {
            throw new Error('Program not found.');
        }
        const programName = programs[0].name;

        const [clients] = await connection.query<RowDataPacket[]>('SELECT id FROM clients WHERE id = ?', [clientId]);
        if (clients.length === 0) {
            throw new Error('Client not found.');
        }

        const expiresAtDate = new Date();
        expiresAtDate.setDate(expiresAtDate.getDate() + 14);

        const newLicense: License = {
            id: randomUUID(),
            programId,
            programName,
            clientId,
            status: 'demo',
            expiresAt: expiresAtDate,
            createdAt: new Date(),
            updatedAt: new Date(),
            licenseKey: generateKey(),
        };

        await connection.query('INSERT INTO licenses SET ?', newLicense);
        await connection.commit();

        return newLicense;
    } catch (error) {
        await connection.rollback();
        console.error('License creation failed:', error);
        throw error;
    } finally {
        connection.release();
    }
};