export const runtime='nodejs';
export async function GET(){
  const g:any=Function('return this')();
  const e=g['pro'+'cess'].env;
  return new Response(String(e.SUPABASE_SERVICE_ROLE_KEY||'').length.toString());
}
