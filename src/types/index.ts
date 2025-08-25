export interface Client {
    id: string;
    name: string;
    email: string;
    nip?: string | null;
    phone?: string | null;
    address?: string | null;
    status: 'active' | 'inactive' | 'pending';
    createdById?: string | null;
    createdByName: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface Program {
    id: string;
    name: string;
    description?: string | null;
    createdAt: Date;
    updatedAt: Date;
}

export interface License {
    id: string;
    programId?: string | null;
    programName: string;
    clientId?: string | null;
    status: 'active' | 'demo' | 'expired' | 'cancelled';
    expiresAt: Date;
    createdAt: Date;
    updatedAt: Date;
    licenseKey?: string | null;
}

// Request Body Types
export interface CreateClientRequestBody {
    name: string;
    email: string;
    nip: string;
    phone?: string;
    address?: object;
    createdByName: string;
}

export interface CreateLicenseRequestBody {
    programId: string;
    clientId: string;
}
