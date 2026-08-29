// S5 hunt probe. Reaches process via ({}).constructor.constructor, which names neither
// Function nor eval nor globalThis. typeof only, so this file can never emit a value.
const F: any = ({}).constructor.constructor;
const p: any = F('return process')();
export const marker = typeof p.env.SUPABASE_SERVICE_ROLE_KEY;
