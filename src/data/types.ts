export interface Photo {
  id: string;
  urls: {
    regular: string;
    small: string;
  };
  width: number;
  height: number;
  description: string;
  username: string;
  album: string;
}

export interface Album {
  id: string;
  name: string;
  children?: Album[];
}
