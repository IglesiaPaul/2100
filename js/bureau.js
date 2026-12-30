// bureau.js - Bureau privé : attribuer les questions, suivre les consultants.
// Les droits sont vérifiés par la base de données, pas ici.
(function () {
    const cfg = window.CONSEIL_CONFIG;
    const KEY = 'conseil.session';
    const $ = id => document.getElementById(id);
    const Q_STATUS = { nouvelle: 'Nouvelle', devis_envoye: 'Devis envoyé', en_cours: 'En cours', livree: 'Livrée', annulee: 'Annulée' };
    const C_STATUS = { candidat: 'Candidat', retenu: 'Retenu', en_pause: 'En pause', refuse: 'Refusé' };
    let session = null;

    function say(text, error) {
        $('msg').textContent = text;
        $('msg').className = error ? 'msg error' : 'msg';
    }

    function el(tag, props, ...children) {
        const node = Object.assign(document.createElement(tag), props);
        node.append(...children);
        return node;
    }

    function keep(s) {
        session = s && { access_token: s.access_token, refresh_token: s.refresh_token };
        if (s) sessionStorage.setItem(KEY, JSON.stringify(session));
        else sessionStorage.removeItem(KEY);
    }

    async function auth(path, body) {
        const res = await fetch(`${cfg.supabaseUrl}/auth/v1/${path}`, {
            method: 'POST',
            headers: { apikey: cfg.supabaseKey, 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json().catch(() => ({}));
    }

    async function api(path, options = {}, retry = true) {
        const res = await fetch(`${cfg.supabaseUrl}/rest/v1/${path}`, {
            ...options,
            headers: {
                apikey: cfg.supabaseKey,
                Authorization: `Bearer ${session.access_token}`,
                'Content-Type': 'application/json'
            }
        });
        if (res.status === 401 && retry) {
            try {
                keep(await auth('token?grant_type=refresh_token', { refresh_token: session.refresh_token }));
            } catch (err) {
                keep(null);
                show();
                throw new Error('session expirée, reconnectez-vous');
            }
            return api(path, options, false);
        }
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.status === 204 ? null : res.json();
    }

    function select(name, options, value) {
        const node = el('select', { name });
        Object.entries(options).forEach(([v, label]) => node.append(el('option', { value: v }, label)));
        node.value = value || '';
        return node;
    }

    function field(label, control, wide) {
        return el('label', { className: wide ? 'wide' : '' }, label, control);
    }

    function money(name, value) {
        return el('input', { name, type: 'number', min: 0, step: '0.01', value: value ?? '' });
    }

    function mail(address, subject, body, label) {
        return el('a', {
            href: `mailto:${encodeURIComponent(address)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
        }, label);
    }

    function saver(rpc, row, fields, links) {
        const form = el('form', {}, el('div', { className: 'fields' }, ...fields),
            el('div', { className: 'actions' }, el('button', { className: 'btn' }, 'Enregistrer'), ...links));
        form.addEventListener('submit', async event => {
            event.preventDefault();
            const patch = { p_id: row.id };
            new FormData(form).forEach((v, k) => { patch[`p_${k}`] = v.trim() === '' ? null : v; });
            try {
                await api(`rpc/${rpc}`, { method: 'POST', body: JSON.stringify(patch) });
                await load();
                say('Enregistré.');
            } catch (err) {
                say(`Non enregistré : ${err.message}.`, true);
            }
        });
        return form;
    }

    function item(row, title, status, facts, text, form, open) {
        const node = el('details', { open },
            el('summary', {}, `${title} `, el('span', { className: 'state' }, status)),
            el('p', { className: 'fine' }, facts.filter(Boolean).join(' · ')),
            el('p', { className: 'quote' }, text), form);
        node.dataset.id = row.id;
        return node;
    }

    function questionItem(q, consultants, open) {
        const available = { '': 'À choisir' };
        consultants.filter(c => c.status === 'retenu' || c.id === q.consultant_id)
            .forEach(c => { available[c.id] = `${c.name} (${c.expertise})`; });
        const chosen = consultants.find(c => c.id === q.consultant_id);
        const links = [mail(q.email, `Votre question : ${q.topic}`, q.answer || '', q.answer ? 'Envoyer la réponse au client' : 'Écrire au client')];
        // Le nom et l'adresse du client ne partent pas avec la question.
        if (chosen) links.push(mail(chosen.email, `Question : ${q.topic}`, q.question, 'Envoyer la question au consultant'));
        const form = saver('admin_conseil_save_question', q, [
            field('Statut', select('status', Q_STATUS, q.status)),
            field('Consultant', select('consultant_id', available, q.consultant_id)),
            field('Prix client (€)', money('client_price', q.client_price)),
            field('Honoraires du consultant (€)', money('consultant_fee', q.consultant_fee)),
            field('Réponse', el('textarea', { name: 'answer', value: q.answer || '' }), true),
            field('Notes privées', el('textarea', { name: 'notes', value: q.notes || '' }), true)
        ], links);
        return item(q, `${q.topic}, ${q.name}`, Q_STATUS[q.status], [
            new Date(q.created_at).toLocaleDateString('fr-FR'), q.email, q.organisation,
            q.deadline && `avant le ${q.deadline.split('-').reverse().join('/')}`, q.budget && `budget : ${q.budget}`
        ], q.question, form, open);
    }

    function consultantItem(c, open) {
        const form = saver('admin_conseil_save_consultant', c, [
            field('Statut', select('status', C_STATUS, c.status)),
            field('Notes privées', el('textarea', { name: 'notes', value: c.notes || '' }), true)
        ], [mail(c.email, 'Votre candidature de consultant', '', 'Écrire au consultant')]);
        return item(c, `${c.name}, ${c.expertise}`, C_STATUS[c.status], [
            new Date(c.created_at).toLocaleDateString('fr-FR'), c.email, c.languages, c.rate, c.link
        ], c.background, form, open);
    }

    async function load() {
        const opened = new Set([...document.querySelectorAll('details[open]')].map(d => d.dataset.id));
        const [allowed, questions, consultants] = await Promise.all([
            api('rpc/is_superadmin', { method: 'POST', body: '{}' }),
            api('conseil_questions?select=*&order=created_at.desc'),
            api('conseil_consultants?select=*&order=created_at.desc')
        ]);
        if (!allowed) throw new Error('ce compte n’a pas accès au bureau');
        $('questions').replaceChildren(...(questions.length
            ? questions.map(q => questionItem(q, consultants, opened.has(q.id))) : ['Aucune question pour l’instant.']));
        $('consultants').replaceChildren(...(consultants.length
            ? consultants.map(c => consultantItem(c, opened.has(c.id))) : ['Aucune candidature pour l’instant.']));
    }

    async function show() {
        $('login').hidden = !!session;
        $('desk').hidden = true;
        if (!session) return;
        try {
            await load();
            $('desk').hidden = false;
        } catch (err) {
            keep(null);
            $('login').hidden = false;
            say(`Accès impossible : ${err.message}.`, true);
        }
    }

    $('login').addEventListener('submit', async event => {
        event.preventDefault();
        const { email, password } = event.target.elements;
        try {
            keep(await auth('token?grant_type=password', { email: email.value, password: password.value }));
            password.value = '';
            say('');
            show();
        } catch (err) {
            say('Connexion refusée. Vérifiez l’e-mail et le mot de passe.', true);
        }
    });
    $('logout').addEventListener('click', () => { keep(null); say(''); show(); });

    if (!cfg.supabaseUrl) {
        say('La base de données n’est pas encore reliée. Pour l’instant, les demandes arrivent par e-mail.');
        return;
    }
    session = JSON.parse(sessionStorage.getItem(KEY) || 'null');
    show();
})();
