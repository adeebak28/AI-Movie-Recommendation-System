export interface Preferences {
  userPrompt: string;
  genre: string;
  mood: string;
  count: number;
}

export interface Movie {
  title: string;
  genre: string[];
  year: number;
  cast: string[];
  reason: string;
  rating: number;
}
