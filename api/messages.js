import { writeFile, readFile, mkdir, access } from 'fs/promises';
import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dirname, 'data');

async function ensureDir(dir) {
  try {
    await access(dir);
  } catch {
    await mkdir(dir, { recursive: true });
  }
}

async function getTokenFile(token) {
  await ensureDir(DATA_DIR);
  return join(DATA_DIR, `${token}.json`);
}

export async function onRequestPost(context) {
  const { request, url } = context;
  const urlObj = new URL(url);
  const token = urlObj.searchParams.get('token');
  if (!token) {
    return new Response('Missing token', { status: 400 });
  }

  const tokenFile = await getTokenFile(token);
  let data = { messages: [], passcode: null };

  try {
    const file = await readFile(tokenFile, 'utf8');
    data = JSON.parse(file);
  } catch {}

  if (request.headers.get('content-type')?.includes('application/json')) {
    const body = await request.json();
    data.messages.push({
      text: body.text?.trim() || '',
      time: new Date().toISOString(),
      unread: true
    });
    await writeFile(tokenFile, JSON.stringify(data, null, 2));
    return new Response('Message sent', { status: 200 });
  } else if (request.method === 'POST') {
    // Set passcode
    const body = await request.json();
    data.passcode = body.passcode || null;
    await writeFile(tokenFile, JSON.stringify(data, null, 2));
    return new Response('Passcode set', { status: 200 });
  }

  return new Response('Invalid method', { status: 405 });
}

export async function onRequestGet(context) {
  const { url } = context;
  const urlObj = new URL(url);
  const token = urlObj.searchParams.get('token');
  const passcode = urlObj.searchParams.get('passcode');
  if (!token || !passcode) {
    return new Response('Missing token/passcode', { status: 400 });
  }

  const tokenFile = await getTokenFile(token);
  let data;
  try {
    const file = await readFile(tokenFile, 'utf8');
    data = JSON.parse(file);
    if (data.passcode !== passcode) {
      return new Response('Invalid passcode', { status: 401 });
    }
  } catch {
    return new Response('No data', { status: 404 });
  }

  return new Response(JSON.stringify(data.messages), {
    headers: { 'Content-Type': 'application/json' }
  });
}

const requestHandler = async (context) => {
  const { request } = context;
  if (request.method === 'POST') {
    return onRequestPost(context);
  }
  return onRequestGet(context);
};

export const POST = requestHandler;
export const GET = requestHandler;

