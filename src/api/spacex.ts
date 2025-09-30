import { Launch, Launchpad } from './types';

const BASE_V5 = 'https://api.spacexdata.com/v5';
const BASE_V4 = 'https://api.spacexdata.com/v4';

export async function fetchAllLaunches(): Promise<Launch[]> {
  const res = await fetch(`${BASE_V5}/launches`);
  if (!res.ok) {
    throw new Error('Failed to fetch launches');
  }
  const data = await res.json();
  return data as Launch[];
}

export async function fetchLaunchpad(id: string): Promise<Launchpad> {
  const res = await fetch(`${BASE_V4}/launchpads/${id}`);
  if (!res.ok) throw new Error('Failed to fetch launchpad');
  return (await res.json()) as Launchpad;
}
