// Réglages du service de conseil.
// Si supabaseUrl est vide, les formulaires préparent un e-mail.
// La clé « publishable » est faite pour être publique : ce sont les règles de
// la base qui protègent les données. Ne jamais mettre ici une
// clé secrète (sb_secret_… ou service_role).
window.CONSEIL_CONFIG = {
    supabaseUrl: 'https://zouzwymwufgutufgxaqf.supabase.co',
    supabaseKey: 'sb_publishable_OmXXjV2mjUnmJ4WXDkIalQ_01sB7s7a',
    email: 'me@pauliglesia.com'
};
