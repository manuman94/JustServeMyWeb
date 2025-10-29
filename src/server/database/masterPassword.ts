import { db } from "./init.js";
import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

export interface MasterPassword {
  id: number;
  password_hash: string;
  created_at: string;
}

export function hasMasterPassword(): boolean {
  const result = db
    .prepare("SELECT id FROM master_password WHERE id = 1")
    .get();
  return !!result;
}

export function setMasterPassword(password: string): void {
  const hash = bcrypt.hashSync(password, SALT_ROUNDS);
  const now = new Date().toISOString();

  db.prepare(
    "INSERT INTO master_password (id, password_hash, created_at) VALUES (1, ?, ?)"
  ).run(hash, now);
}

export function verifyMasterPassword(password: string): boolean {
  const result = db
    .prepare("SELECT password_hash FROM master_password WHERE id = 1")
    .get() as MasterPassword | undefined;

  if (!result) {
    return false;
  }

  return bcrypt.compareSync(password, result.password_hash);
}
