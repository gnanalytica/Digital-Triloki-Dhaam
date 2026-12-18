import { lstatSync, readFileSync } from 'node:fs';
import path from 'node:path';
import type { Tr } from './types';

export type WebsiteVolunteer = { name: string; description: Tr; photo: string };
export type WebsitePujaItem = { id: string; name: Tr; description: Tr; image: string; price: number; currency: string; available: boolean };

function object(value: unknown, context: string): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error(`${context}: expected an object`);
  return value as Record<string, unknown>;
}

function text(value: unknown, context: string): string {
  if (typeof value !== 'string' || !value.trim()) throw new Error(`${context}: expected non-empty text`);
  return value.trim();
}

function translated(value: unknown, context: string): Tr {
  const data = object(value, context);
  const nl = text(data.nl, `${context}.nl`);
  const en = data.en === undefined ? undefined : text(data.en, `${context}.en`);
  const hi = data.hi === undefined ? undefined : text(data.hi, `${context}.hi`);
  return { nl, en, hi };
}

function image(value: unknown, root: string, folder: string, context: string): string {
  const name = text(value, context);
  if (name.startsWith('.') || path.basename(name) !== name || name.includes('\\') ||
      !['.jpg', '.jpeg', '.png'].includes(path.extname(name).toLowerCase())) {
    throw new Error(`${context}: expected a local JPG or PNG filename`);
  }
  if (!lstatSync(path.join(root, folder, name)).isFile()) throw new Error(`${context}: image is not a regular file`);
  return `/website/${folder}/${encodeURIComponent(name)}`;
}

function items(root: string, folder: string, filename: string): unknown[] {
  let contents: string;
  try {
    contents = readFileSync(path.join(root, folder, filename), 'utf8');
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'ENOENT') return [];
    throw error;
  }
  const data = object(JSON.parse(contents), filename);
  if (data._example === true) {
    console.warn(`${filename}: example data is not published`);
    return [];
  }
  if (!Array.isArray(data.items)) throw new Error(`${filename}: items must be an array`);
  return data.items;
}

export function getWebsiteVolunteers(root = path.join(process.cwd(), 'public', 'website')): WebsiteVolunteer[] {
  return items(root, 'volunteers', 'volunteers.json').map((value, index) => {
    const context = `volunteers.json item ${index + 1}`;
    const data = object(value, context);
    return {
      name: text(data.name, `${context}.name`),
      description: translated(data.description, `${context}.description`),
      photo: image(data.photo, root, 'volunteers', `${context}.photo`),
    };
  });
}

export function getWebsitePujaItems(root = path.join(process.cwd(), 'public', 'website')): WebsitePujaItem[] {
  const ids = new Set<string>();
  return items(root, 'puja-inventory', 'inventory.json').map((value, index) => {
    const context = `inventory.json item ${index + 1}`;
    const data = object(value, context);
    const id = text(data.id, `${context}.id`);
    if (ids.has(id)) throw new Error(`${context}: duplicate id`);
    ids.add(id);
    if (typeof data.price !== 'number' || !Number.isFinite(data.price) || data.price < 0) throw new Error(`${context}: invalid price`);
    const currency = text(data.currency, `${context}.currency`);
    if (!/^[A-Z]{3}$/.test(currency)) throw new Error(`${context}: invalid currency`);
    if (typeof data.available !== 'boolean') throw new Error(`${context}: available must be true or false`);
    return {
      id,
      name: translated(data.name, `${context}.name`),
      description: translated(data.description, `${context}.description`),
      image: image(data.image, root, 'puja-inventory', `${context}.image`),
      price: data.price,
      currency,
      available: data.available,
    };
  });
}
