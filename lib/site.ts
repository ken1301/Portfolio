const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const rawSiteUrl = configuredSiteUrl ?? "https://portfolio-ken1301s-projects.vercel.app";

export const siteUrl = new URL(/^https?:\/\//i.test(rawSiteUrl) ? rawSiteUrl : `https://${rawSiteUrl}`);

export const linkedinUrl = "https://www.linkedin.com/in/tu%E1%BA%A5n-ki%E1%BB%87t-%C4%91%E1%BB%97-l%C3%AA-6a3674418/";
