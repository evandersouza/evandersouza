import fs from 'fs';
import path from 'path';

const dataDir = path.join(process.cwd(), 'data');
const usersFile = path.join(dataDir, 'users.json');
const memorialsFile = path.join(dataDir, 'memorials.json');

function ensureFiles() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(usersFile)) fs.writeFileSync(usersFile, JSON.stringify([], null, 2));
  if (!fs.existsSync(memorialsFile)) fs.writeFileSync(memorialsFile, JSON.stringify([], null, 2));
}

export type User = { id: string; email: string; password: string };
export type Message = { author: string; text: string; createdAt: string };
export type Memorial = {
  id: string;
  userId: string;
  name: string;
  slug: string;
  birthDate?: string;
  deathDate?: string;
  location?: string;
  bio?: string;
  photos: string[];
  videos: string[];
  messages: Message[];
};

export const db = {
  getUsers(): User[] {
    ensureFiles();
    return JSON.parse(fs.readFileSync(usersFile, 'utf-8'));
  },
  saveUsers(users: User[]) {
    ensureFiles();
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
  },
  getMemorials(): Memorial[] {
    ensureFiles();
    return JSON.parse(fs.readFileSync(memorialsFile, 'utf-8'));
  },
  saveMemorials(memorials: Memorial[]) {
    ensureFiles();
    fs.writeFileSync(memorialsFile, JSON.stringify(memorials, null, 2));
  }
};
