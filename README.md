# 2100

Site statique publié par GitHub Pages : https://iglesiapaul.github.io/2100/

## Conseil en géopolitique

- `conseil.html` : un client pose une question, un consultant se présente.
- `bureau.html` : bureau privé pour choisir le consultant, fixer le prix et garder la réponse.

Les demandes sont enregistrées dans une base Supabase, réglée dans `js/conseil-config.js`. Si `supabaseUrl` est vide ou si la base ne répond pas, les formulaires proposent un e-mail à la place.

Un visiteur peut envoyer une demande, jamais en lire une. Le bureau s’ouvre avec un compte administrateur de cette base. Ce dépôt est public : n’y mettre aucune clé secrète.
