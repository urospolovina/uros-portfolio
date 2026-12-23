import { llmsFullTxt } from '@/lib/llms';

export const GET = async () => new Response(await llmsFullTxt());
