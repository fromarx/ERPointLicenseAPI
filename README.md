# License Key API Service

This is a standalone Node.js, Express, and TypeScript API service designed for managing software licenses, clients, and programs. It provides endpoints to create and retrieve clients, programs, and licenses.

This service is designed to connect to an existing CRM database but operates as a separate, independent microservice.

## Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Service](#running-the-service)
- [API Documentation](#api-documentation)
  - [GET /api/clients/:nip](#get-apiclientsnip)
  - [POST /api/clients](#post-apiclients)
  - [GET /api/programs/:name](#get-apiprogramsname)
  - [POST /api/licenses](#post-apilicenses)
  - [GET /api/licenses/:licenseKey](#get-apilicenseslicensekey)
  - [GET /api/licenses/client/:clientId/program/:programId](#get-apilicensesclientclientidprogramprogramid)

## Features

-   **Client Management**: Endpoints to create and retrieve clients.
-   **Program Retrieval**: Endpoint to fetch program details by name.
-   **License Management**: Endpoints to create and retrieve licenses.
-   **Secure by Design**: Protected POST endpoints use a static API key for machine-to-machine authentication.
-   **Built with TypeScript**: Ensures type safety and better developer experience.
-   **Layered Architecture**: Clean separation of concerns (Controllers, Services, Routes).

## Prerequisites

-   [Node.js](https://nodejs.org/) (v18.x or later recommended)
-   [npm](https://www.npmjs.com/) or [Yarn](https://yarnpkg.com/)
-   Access to a MySQL database with the required table structure for `clients`, `programs`, and `licenses`.

## Installation

1.  Clone the repository or download the source code.
2.  Navigate to the project directory:
    ```bash
    cd license-api-service
    ```
3.  Install the dependencies:
    ```bash
    npm install
    ```

## Configuration

The service is configured using environment variables.

1.  Create a `.env` file in the root of the project by copying the example file:
    ```bash
    cp .env.example .env
    ```
2.  Open the `.env` file and set the following variables:

    -   `DATABASE_URL`: The connection string for your MySQL database.
        -   Format: `mysql://USER:PASSWORD@HOST:PORT/DATABASE`
        -   Example: `mysql://admin:mysecretpassword@db.example.com:3306/my_crm`

    -   `LICENSE_API_KEY`: A strong, randomly generated string. This key is required to access protected `POST` endpoints.
        -   Example: `aBcDeFgHiJkLmNoPqRsTuVwXyZ123456`
    
    -   `PORT` (Optional): The port the server will run on. Defaults to `3000`.

## Running the Service

-   **For development (with auto-reloading):**
    ```bash
    npm run dev
    ```
    The server will start on the port specified in your `.env` file (e.g., `http://localhost:3000`).

-   **For production:**
    1.  First, build the TypeScript code into JavaScript:
        ```bash
        npm run build
        ```
    2.  Then, run the compiled code:
        ```bash
        npm run start
        ```

## API Documentation

Authentication is required for `POST` endpoints via the `X-API-Key` header.

---

### GET /api/clients/:nip

Retrieves a single client by their NIP (tax identification number).

-   **Method**: `GET`
-   **Path**: `/api/clients/1234567890`
-   **Authentication**: None required.

#### Success Response (200 OK)

```json
{
    "id": "a1b2c3d4-e5f6-a7b8-c9d0-e1f2a3b4c5d6",
    "name": "Awesome Inc.",
    "email": "contact@awesome.com",
    "nip": "1234567890",
    "phone": "555-123-456",
    "address": "{\"street\":\"123 Main St\",\"city\":\"Anytown\"}",
    "status": "active",
    "createdById": null,
    "createdByName": "API Initializer",
    "createdAt": "2024-09-15T12:00:00.000Z",
    "updatedAt": "2024-09-15T12:00:00.000Z"
}
```

#### Error Response (404 Not Found)

```json
{
  "error": "Client not found."
}
```

---

### POST /api/clients

Creates a new client.

-   **Method**: `POST`
-   **Path**: `/api/clients`
-   **Authentication**: **Required** (`X-API-Key` header).

#### Request Body

```json
{
  "name": "New Awesome Inc.",
  "email": "john.doe@newawesome.com",
  "nip": "0987654321",
  "phone": "555-987-654",
  "address": { "street": "456 Side St", "city": "Newville" },
  "createdByName": "WebApp Form"
}
```

#### Success Response (201 Created)

Returns the newly created client object.

```json
{
    "id": "f1e2d3c4-b5a6-f7e8-d9c0-b1a2f3e4d5c6",
    "name": "New Awesome Inc.",
    "email": "john.doe@newawesome.com",
    "nip": "0987654321",
    "phone": "555-987-654",
    "address": "{\"street\":\"456 Side St\",\"city\":\"Newville\"}",
    "status": "active",
    "createdByName": "WebApp Form",
    "createdAt": "2024-09-16T10:30:00.000Z",
    "updatedAt": "2024-09-16T10:30:00.000Z"
}
```

---

### GET /api/programs/:name

Retrieves a single program by its name.

-   **Method**: `GET`
-   **Path**: `/api/programs/SuperSoftware`
-   **Authentication**: None required.

#### Success Response (200 OK)

```json
{
    "id": "prog-a1b2-c3d4-e5f6",
    "name": "SuperSoftware",
    "description": "The best software for everything.",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

---

### POST /api/licenses

Creates a new 14-day demo license for a client and program. The license `status` is automatically set to `demo` and `expiresAt` is set to 14 days from the creation date.

-   **Method**: `POST`
-   **Path**: `/api/licenses`
-   **Authentication**: **Required** (`X-API-Key` header).

#### Request Body

```json
{
  "programId": "prog-a1b2-c3d4-e5f6",
  "clientId": "f1e2d3c4-b5a6-f7e8-d9c0-b1a2f3e4d5c6"
}
```

#### Success Response (201 Created)

Returns the newly created license object.

```json
{
    "id": "lic-z9y8-x7w6-v5u4",
    "programId": "prog-a1b2-c3d4-e5f6",
    "programName": "SuperSoftware",
    "clientId": "f1e2d3c4-b5a6-f7e8-d9c0-b1a2f3e4d5c6",
    "status": "demo",
    "expiresAt": "2024-09-30T11:00:00.000Z",
    "createdAt": "2024-09-16T11:00:00.000Z",
    "updatedAt": "2024-09-16T11:00:00.000Z",
    "licenseKey": "d3a2b1f0e9c8d7a6b5c4d3e2f1a0b9c8"
}
```

---

### GET /api/licenses/:licenseKey

Retrieves a single license by its unique key.

-   **Method**: `GET`
-   **Path**: `/api/licenses/d3a2b1f0e9c8d7a6b5c4d3e2f1a0b9c8`
-   **Authentication**: None required.

#### Success Response (200 OK)

Returns the full license object.
```json
{
    "id": "lic-z9y8-x7w6-v5u4",
    "programId": "prog-a1b2-c3d4-e5f6",
    "programName": "SuperSoftware",
    "clientId": "f1e2d3c4-b5a6-f7e8-d9c0-b1a2f3e4d5c6",
    "status": "active",
    "expiresAt": "2025-09-16T23:59:59.000Z",
    "createdAt": "2024-09-16T11:00:00.000Z",
    "updatedAt": "2024-09-16T11:00:00.000Z",
    "licenseKey": "d3a2b1f0e9c8d7a6b5c4d3e2f1a0b9c8"
}
```
---

### GET /api/licenses/client/:clientId/program/:programId

Retrieves all licenses for a specific client and a specific program.

-   **Method**: `GET`
-   **Path**: `/api/licenses/client/f1e2d3c4-b5a6-f7e8-d9c0-b1a2f3e4d5c6/program/prog-a1b2-c3d4-e5f6`
-   **Authentication**: None required.

#### Success Response (200 OK)

Returns an array of license objects.

```json
[
    {
        "id": "lic-z9y8-x7w6-v5u4",
        "programId": "prog-a1b2-c3d4-e5f6",
        "programName": "SuperSoftware",
        "clientId": "f1e2d3c4-b5a6-f7e8-d9c0-b1a2f3e4d5c6",
        "status": "demo",
        "expiresAt": "2024-09-30T11:00:00.000Z",
        "createdAt": "2024-09-16T11:00:00.000Z",
        "updatedAt": "2024-09-16T11:00:00.000Z",
        "licenseKey": "d3a2b1f0e9c8d7a6b5c4d3e2f1a0b9c8"
    },
    {
        "id": "lic-a1b2-c3d4-e5f6",
        "programId": "prog-a1b2-c3d4-e5f6",
        "programName": "SuperSoftware",
        "clientId": "f1e2d3c4-b5a6-f7e8-d9c0-b1a2f3e4d5c6",
        "status": "active",
        "expiresAt": "2025-09-16T23:59:59.000Z",
        "createdAt": "2024-09-15T10:00:00.000Z",
        "updatedAt": "2024-09-15T10:00:00.000Z",
        "licenseKey": "a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5"
    }
]
```

#### Error Response (404 Not Found)

```json
{
  "error": "No licenses found for the specified client and program."
}
```
