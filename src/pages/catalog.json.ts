import { catalogRows } from '../lib/data';

export async function GET() {
  return new Response(JSON.stringify(await catalogRows()), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
