import { lstatSync, readFileSync } from 'node:fs';
import path from 'node:path';
import type { Tr } from './types';

export type WebsiteVolunteer = { name: string; description: Tr; photo: string };
export type WebsitePujaItem = { id: string; name: Tr; description: Tr; image: string; price: number; priceMax?: number; images?: string[]; currency: string; available: boolean };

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
      !['.jpg', '.jpeg', '.png', '.webp'].includes(path.extname(name).toLowerCase())) {
    throw new Error(`${context}: expected a local JPG, PNG or WebP filename`);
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

function profiles(root: string, folder: string, filename: string): WebsiteVolunteer[] {
  return items(root, folder, filename).map((value, index) => {
    const context = `${filename} item ${index + 1}`;
    const data = object(value, context);
    return {
      name: text(data.name, `${context}.name`),
      description: translated(data.description, `${context}.description`),
      photo: image(data.photo, root, folder, `${context}.photo`),
    };
  });
}

const websiteRoot = () => path.join(process.cwd(), 'public', 'website');
export const getWebsiteVolunteers = (root = websiteRoot()) => profiles(root, 'volunteers', 'volunteers.json');
export const getWebsitePeople = (root = websiteRoot()) => profiles(root, 'people', 'people.json');
export const getWebsiteCoreTeam = (root = websiteRoot()) => profiles(root, 'core-team', 'core-team.json');

export function getWebsitePujaItems(root = path.join(process.cwd(), 'public', 'website')): WebsitePujaItem[] {
  const ids = new Set<string>();
  return items(root, 'puja-inventory', 'inventory.json').map((value, index) => {
    const context = `inventory.json item ${index + 1}`;
    const data = object(value, context);
    const id = text(data.id, `${context}.id`);
    if (ids.has(id)) throw new Error(`${context}: duplicate id`);
    ids.add(id);
    if (typeof data.price !== 'number' || !Number.isFinite(data.price) || data.price < 0) throw new Error(`${context}: invalid price`);
    if (data.priceMax !== undefined && (typeof data.priceMax !== 'number' || !Number.isFinite(data.priceMax) || data.priceMax < data.price)) throw new Error(`${context}: invalid maximum price`);
    if (data.images !== undefined && (!Array.isArray(data.images) || data.images.length > 10)) throw new Error(`${context}: images must be an array of up to ten local filenames`);
    const currency = text(data.currency, `${context}.currency`);
    if (!/^[A-Z]{3}$/.test(currency)) throw new Error(`${context}: invalid currency`);
    if (typeof data.available !== 'boolean') throw new Error(`${context}: available must be true or false`);
    return {
      id,
      name: translated(data.name, `${context}.name`),
      description: translated(data.description, `${context}.description`),
      image: image(data.image, root, 'puja-inventory', `${context}.image`),
      price: data.price,
      ...(data.priceMax !== undefined ? { priceMax: data.priceMax as number } : {}),
      ...(Array.isArray(data.images) ? { images: data.images.map((name, index) => image(name, root, 'puja-inventory', `${context}.images[${index}]`)) } : {}),
      currency,
      available: data.available,
    };
  });
}

/** Explicit display-only catalogue previews never expose example prices or stock claims. */
export type WebsitePujaPreview = { id: string; name: Tr; image: string };
export function getWebsitePujaPreviews(root = websiteRoot()): WebsitePujaPreview[] {
  let data: Record<string, unknown>;
  try { data = object(JSON.parse(readFileSync(path.join(root, 'puja-inventory', 'inventory.json'), 'utf8')), 'inventory.json'); }
  catch (error) { if (typeof error === 'object' && error && 'code' in error && error.code === 'ENOENT') return []; throw error; }
  if (data._example !== true || !Array.isArray(data.items)) return [];
  return data.items.map((value, index) => {
    const item = object(value, `catalogue preview ${index + 1}`);
    return { id: text(item.id, 'preview.id'), name: translated(item.name, 'preview.name'), image: image(item.image, root, 'puja-inventory', 'preview.image') };
  });
}
