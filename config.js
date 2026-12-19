/* Settings for the Tribeca study site. Fill in the two Supabase values once (see SETUP.md).
   They are safe to publish: players can only add their own progress, and only the coach code
   (which is not in this file) can read it. */
window.TRB_CONFIG = {
  supabaseUrl: 'https://icbkfbjiautcmqfvesst.supabase.co',
  supabaseKey: 'sb_publishable_YAcKNTlYByhcqxIALpv98g_JJNMZssp',
  start: '2026-12-19', // Day 1 of the study road. Days 1 to 9 open one per day from here.
  final: '2026-12-31'  // the day the final test (Day 10) opens
};
