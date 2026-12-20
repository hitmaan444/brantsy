// BRANTSY site settings.
// Fill in the two Supabase values from: Supabase dashboard -> Project Settings -> API.
// The anon key is meant to be public; the database rules (supabase/schema.sql) keep private data safe.
// NEVER put the service_role key here.
window.BRANTSY_CONFIG = {
  supabaseUrl: '',      // e.g. 'https://abcdefgh.supabase.co'
  supabaseAnonKey: '',  // the "anon public" key
  facebook: 'https://www.facebook.com/search/top?q=Brantsy%20Studio' // swap for your Page link
};
