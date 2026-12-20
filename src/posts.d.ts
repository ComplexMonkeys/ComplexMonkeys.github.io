declare module 'virtual:posts' {
  export interface Post {
    slug: string;
    title: string;
    date: string;
    size: number;
    minutes: number;
    html: string;
  }
  export const posts: Post[];
  export const cv: Post | null;
}
