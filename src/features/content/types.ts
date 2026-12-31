export type MDXBody = {
  raw: string;
};

export type Craft = {
  title: string;
  date: string;
  description: string;
  video?: string;
  poster?: string;
  image?: string;
  tags?: string[];
  published: boolean;
  body: MDXBody;
  slug: string;
  url: string;
  readingTime: number;
};

export type Post = {
  title: string;
  topic: string;
  date: string;
  description?: string;
  published: boolean;
  body: MDXBody;
  slug: string;
  url: string;
  readingTime: number;
};

export type DesignSystemSample = {
  title: string;
  body: MDXBody;
};
