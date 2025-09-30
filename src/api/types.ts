export interface Launch {
  id: string;
  name: string;
  date_utc: string;
  success: boolean | null;
  upcoming: boolean;
  links: {
    patch: { small?: string | null; large?: string | null };
    flickr: { small: string[]; original: string[] };
  };
  launchpad?: string;
}

export interface Launchpad {
  id: string;
  name: string;
  locality: string;
  region: string;
  latitude: number;
  longitude: number;
}
