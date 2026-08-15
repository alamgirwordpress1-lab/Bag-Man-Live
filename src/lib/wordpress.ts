const API_URL = process.env.WORDPRESS_API_URL!;

const commonHeaders = {
  "User-Agent": "Mozilla/5.0 (compatible; NextJSApp/1.0; +https://omhelp.co.uk/alamgir)",
};

/* ---------- interface Types all ---------- */

export interface Post {
  id: number;
  slug: string;

  title: {
    rendered: string;
  };

  excerpt: {
    rendered: string;
  };

  content: {
    rendered: string;
  };

  date: string;

  _embedded?: {
    "wp:featuredmedia"?: {
      source_url: string;
      alt_text: string;
    }[];
  };
}

/* ---------- Pages Interface ---------- */

export interface Page<TAcf> {
  id: number;
  slug: string;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  featured_media: number;

  // WordPress-এর native ACF output (image field এখানে শুধু ID হিসেবে আসে)
  acf: TAcf;

  // child theme-এর bbm field: custom meta + get_fields() দিয়ে formatted Next js a jasse
  bbm?: PageCustomMeta & {
    acf: TAcf;
  };

  _embedded?: {
    "wp:featuredmedia"?: {
      source_url: string;
      alt_text: string;
    }[];
  };
}

export interface AcfImage {
  url: string;
  alt: string;
  width: number;
  height: number;
}
export interface HomeAcf {
  intro_heading: string;
  heading_top_text: string;
  heading_middle_mark_text: string;
  heading_down_text: string;
  description: string;
  hero_banner_image: AcfImageValue;
}

// export interface AboutAcf {
//   story_title: string;
//   team_description: string;
// }

export interface PageCustomMeta {
  site_logo: BbmImage | null;
  hero_cta_text: string;
  hero_cta_url: string;
  promo_note: string;
  phone_number: string;
  opening_hours: string;
}

export interface BbmImage {
  id: number;
  url: string;
  alt: string;
  width: number | null;
  height: number | null;
  sizes: {
    thumbnail: string;
    medium: string;
    large: string;
  };
}

export interface SiteSettings {
  logo: BbmImage | null;
  phone: string;
  whatsapp: string;
  facebook: string;
  hours: string;
  footer_note: string;
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  // WORDPRESS_API_URL শেষ হয় /wp/v2 দিয়ে — এই endpoint অন্য namespace-এ
  const base = API_URL.replace(/\/wp\/v2\/?$/, "");

  const res = await fetch(`${base}/bbm/v1/site`, {
    headers: commonHeaders,
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    console.error(`Failed to fetch site settings: ${res.status}`);
    return null;
  }

  return res.json();
}

/* ---------- Posts ---------- */

export async function getAllPosts(): Promise<Post[]> {
  const res = await fetch(`${API_URL}/posts?_embed&per_page=12`, {
    headers: commonHeaders,
    next: {
      revalidate: 60, // 60 second por por url a hit hobe
    },
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Failed to fetch posts: ${res.status} ${res.statusText} ${body}`);
  }

  return res.json();
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const res = await fetch(`${API_URL}/posts?slug=${slug}&_embed`, {
    headers: commonHeaders,
    next: {
      revalidate: 60, // 60 second por por url a hit hobe
    },
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Failed to fetch post: ${res.status} ${res.statusText} ${body}`);
  }

  const posts: Post[] = await res.json();

  return posts[0] ?? null;
}

/* ---------- Pages  ---------- */

// base function (internal)

async function fetchPage<TAcf>(slug: string): Promise<Page<TAcf> | null> {
  const res = await fetch(`${API_URL}/pages?slug=${slug}&_embed`, {
    headers: commonHeaders,
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Failed to fetch page "${slug}": ${res.status} ${body}`);
  }

  const pages: Page<TAcf>[] = await res.json();
  return pages[0] ?? null;
}

// pages  function
export function getHomePage() {
  return fetchPage<HomeAcf>("home");
}

// export function getAboutPage() {
//   return fetchPage<AboutAcf>("about");
// }

/* ---------- ACF Image helpers ---------- */

// ACF's native REST output sends the raw attachment ID for image fields,
// even when "Return Format" is set to Image Array. So the value can arrive
// as a number, an object, or false. resolveAcfImage() normalises all three.
export type AcfImageValue = number | AcfImage | false | null;

export interface MediaItem {
  id: number;
  source_url: string;
  alt_text: string;
  media_details?: {
    width: number;
    height: number;
  };
}

export async function getMediaById(id: number): Promise<MediaItem | null> {
  const res = await fetch(`${API_URL}/media/${id}`, {
    headers: commonHeaders,
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    console.error(`Failed to fetch media ${id}: ${res.status}`);
    return null;
  }

  return res.json();
}

export async function resolveAcfImage(
  value: AcfImageValue | undefined,
): Promise<{ url: string; alt: string } | null> {
  if (!value) return null;

  if (typeof value === "object") {
    return { url: value.url, alt: value.alt ?? "" };
  }

  const media = await getMediaById(value);
  if (!media) return null;

  return { url: media.source_url, alt: media.alt_text ?? "" };
}

/* ---------- CPT ---------- */

export interface Supply {
  id: number;
  slug: string;
  menu_order: number;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  "supply-category": number[];
  _embedded?: {
    "wp:featuredmedia"?: { source_url: string; alt_text: string }[];
  };
}

export async function getAllSupplies(): Promise<Supply[]> {
  const res = await fetch(`${API_URL}/supplies?_embed&per_page=100&orderby=menu_order&order=desc`, {
    headers: commonHeaders,
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    console.error(`Failed to fetch supplies: ${res.status}`);
    return [];
  }

  return res.json();
}

/* ---------- WordPress Nav Menu ---------- */

export interface MenuItem {
  id: number;
  title: string;
  description: string;
  url: string;
  path: string;
  target: string | null;
  type: string;
  object: string;
  object_id: number;
  classes: string[];
  mega: boolean;
  columns: number;
  children: MenuItem[];
}

export interface Menu {
  location: string;
  name: string;
  items: MenuItem[];
}

export async function getMenu(location: string): Promise<Menu | null> {
  // WORDPRESS_API_URL /wp/v2  — menu endpoint  namespace
  const base = API_URL.replace(/\/wp\/v2\/?$/, "");

  const res = await fetch(`${base}/bbm/v1/menu/${location}`, {
    headers: commonHeaders,
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    console.error(`Failed to fetch menu "${location}": ${res.status}`);
    return null;
  }

  return res.json();
}
