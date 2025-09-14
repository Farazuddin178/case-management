// assets/idb-utils.js
// Simple IndexedDB wrapper using promises

const DB_NAME = 'CaseAppDB';
const DB_VERSION = 1;
const STORES = {
    users: 'users',
    cases: 'cases',
    tasks: 'tasks',
    attachments: 'attachments',
    audit: 'audit'
};

let db;

async function initDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            db = request.result;
            resolve(db);
        };

        request.onupgradeneeded = (e) => {
            db = e.target.result;

            // Users store
            if (!db.objectStoreNames.contains(STORES.users)) {
                const userStore = db.createObjectStore(STORES.users, { keyPath: 'username' });
                userStore.createIndex('role', 'role');
            }

            // Cases store
            if (!db.objectStoreNames.contains(STORES.cases)) {
                const caseStore = db.createObjectStore(STORES.cases, { keyPath: 'id', autoIncrement: false });
                caseStore.createIndex('caseNumber', 'caseNumber');
                caseStore.createIndex('srNumber', 'srNumber');
            }

            // Tasks store
            if (!db.objectStoreNames.contains(STORES.tasks)) {
                const taskStore = db.createObjectStore(STORES.tasks, { keyPath: 'id', autoIncrement: false });
                taskStore.createIndex('caseId', 'caseId');
                taskStore.createIndex('status', 'status');
            }

            // Attachments store
            if (!db.objectStoreNames.contains(STORES.attachments)) {
                const attachStore = db.createObjectStore(STORES.attachments, { keyPath: 'id', autoIncrement: false });
                attachStore.createIndex('caseId', 'caseId');
            }

            // Audit store
            if (!db.objectStoreNames.contains(STORES.audit)) {
                const auditStore = db.createObjectStore(STORES.audit, { keyPath: 'id', autoIncrement: true });
            }
        };
    });
}

function getTransaction(storeName, mode = 'readonly') {
    if (!db) throw new Error('DB not initialized');
    return db.transaction(storeName, mode).objectStore(storeName);
}

async function add(storeName, data) {
    return new Promise((resolve, reject) => {
        const tx = getTransaction(storeName, 'readwrite');
        const request = tx.add(data);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

async function get(storeName, key) {
    return new Promise((resolve, reject) => {
        const tx = getTransaction(storeName);
        const request = tx.get(key);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

async function update(storeName, data) {
    return new Promise((resolve, reject) => {
        const tx = getTransaction(storeName, 'readwrite');
        const request = tx.put(data);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

async function del(storeName, key) {
    return new Promise((resolve, reject) => {
        const tx = getTransaction(storeName, 'readwrite');
        const request = tx.delete(key);
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
    });
}

async function getAll(storeName, query = null) {
    return new Promise((resolve, reject) => {
        const tx = getTransaction(storeName);
        let request;
        if (query && query.index) {
            const index = tx.index(query.index);
            request = index.getAll(query.value ? IDBKeyRange.bound(query.value, query.upper || undefined) : undefined);
        } else {
            request = tx.getAll();
        }
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

// Export for use
window.IDBUtils = { initDB, add, get, update, del, getAll, STORES };