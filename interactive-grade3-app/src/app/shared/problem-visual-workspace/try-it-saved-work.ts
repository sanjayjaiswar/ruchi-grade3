export type TryItChoices = {
  owner: number;
  arrays?: number[];
  fractions?: number[];
  hotspots?: number[];
  perimeter?: string[];
  cells?: string[];
  plot?: number[];
};

export type TryItSavedWork = {
  fields: string[];
  ink: Array<{ index: number; image: Blob }>;
  choices: TryItChoices[];
  matches: [number, number][];
};

let database: Promise<IDBDatabase> | undefined;

function openDatabase(): Promise<IDBDatabase> {
  if (database) return database;
  database = new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open('grade3-iready-try-it', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('pages');
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error('Worksheet storage is busy'));
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => { db.close(); database = undefined; };
      resolve(db);
    };
  }).catch(error => { database = undefined; throw error; });
  return database;
}

export async function readTryItWork(key: string): Promise<TryItSavedWork | undefined> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('pages', 'readonly');
    const request = tx.objectStore('pages').get(key);
    request.onsuccess = () => resolve(request.result);
    tx.onabort = () => reject(tx.error);
    request.onerror = () => reject(request.error);
  });
}

export async function writeTryItWork(key: string, work: TryItSavedWork): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('pages', 'readwrite');
    tx.oncomplete = () => resolve();
    tx.onabort = () => reject(tx.error);
    tx.onerror = () => reject(tx.error);
    tx.objectStore('pages').put(work, key);
  });
}
