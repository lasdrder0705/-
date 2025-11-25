import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { v4 as uuidv4 } from 'uuid';

const FOLDER = 'AndroidTableAlarm';
const DATA_FILE = 'data.json';
const CONTACTS_FILE = 'contacts.json';

// Helper: Ensure folder and file exist
const ensureFile = async (filename) => {
    try {
        // Check if folder exists, if not create
        try {
            await Filesystem.readdir({
                path: FOLDER,
                directory: Directory.Documents
            });
        } catch (e) {
            await Filesystem.mkdir({
                path: FOLDER,
                directory: Directory.Documents,
                recursive: true
            });
        }

        // Check if file exists
        try {
            await Filesystem.stat({
                path: `${FOLDER}/${filename}`,
                directory: Directory.Documents
            });
        } catch (e) {
            // Create empty file
            await Filesystem.writeFile({
                path: `${FOLDER}/${filename}`,
                data: JSON.stringify([]),
                directory: Directory.Documents,
                encoding: Encoding.UTF8
            });
        }
    } catch (err) {
        console.error('Error ensuring file:', err);
    }
};

// Helper: Read JSON
const readJSON = async (filename) => {
    await ensureFile(filename);
    try {
        const contents = await Filesystem.readFile({
            path: `${FOLDER}/${filename}`,
            directory: Directory.Documents,
            encoding: Encoding.UTF8
        });
        return JSON.parse(contents.data);
    } catch (err) {
        console.error('Error reading file:', err);
        return [];
    }
};

// Helper: Write JSON
const writeJSON = async (filename, data) => {
    await ensureFile(filename);
    try {
        await Filesystem.writeFile({
            path: `${FOLDER}/${filename}`,
            data: JSON.stringify(data, null, 2),
            directory: Directory.Documents,
            encoding: Encoding.UTF8
        });
    } catch (err) {
        console.error('Error writing file:', err);
    }
};

export const storageService = {
    // --- Records ---
    async getAllRecords() {
        return await readJSON(DATA_FILE);
    },

    async saveRecord(record) {
        const records = await this.getAllRecords();
        if (record.id) {
            const index = records.findIndex(r => r.id === record.id);
            if (index !== -1) {
                records[index] = record;
            } else {
                records.push(record);
            }
        } else {
            record.id = uuidv4();
            records.push(record);
        }
        await writeJSON(DATA_FILE, records);
        return record;
    },

    async deleteRecord(id) {
        const records = await this.getAllRecords();
        const newRecords = records.filter(r => r.id !== id);
        await writeJSON(DATA_FILE, newRecords);
    },

    // --- Contacts ---
    async getAllContacts() {
        return await readJSON(CONTACTS_FILE);
    },

    async saveContact(contact) {
        const contacts = await this.getAllContacts();
        if (contact.id) {
            const index = contacts.findIndex(c => c.id === contact.id);
            if (index !== -1) {
                contacts[index] = contact;
            } else {
                contacts.push(contact);
            }
        } else {
            contact.id = uuidv4();
            contacts.push(contact);
        }
        await writeJSON(CONTACTS_FILE, contacts);
        return contact;
    },

    async deleteContact(id) {
        const contacts = await this.getAllContacts();
        const newContacts = contacts.filter(c => c.id !== id);
        await writeJSON(CONTACTS_FILE, newContacts);
    },

    async findContactByPhone(phone) {
        const contacts = await this.getAllContacts();
        return contacts.find(c => c.phone === phone);
    }
};
