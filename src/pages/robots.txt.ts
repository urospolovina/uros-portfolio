import { robotsTxt } from '@/config/crawlers';
import { absoluteUrl } from '@/lib/schema';

export const GET = () => new Response(robotsTxt(absoluteUrl('/sitemap-index.xml')));
