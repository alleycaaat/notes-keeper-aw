import { Client, Account, Databases } from "appwrite";

const client = new Client()
    .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT)
    .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);

const account = new Account(client),
    databases = new Databases(client),
    DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID,
    COLLECTION_ID = import.meta.env.VITE_APPWRITE_COLLECTION_ID;
    
export { client, account, databases, DATABASE_ID, COLLECTION_ID };