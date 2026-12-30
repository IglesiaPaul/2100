// conseil.js - Envoi des questions de clients et des candidatures
(function () {
    const cfg = window.CONSEIL_CONFIG;

    function labelOf(field) {
        return field.closest('label').firstChild.textContent.trim();
    }

    function emailText(form) {
        return [...form.elements]
            .filter(f => f.name && f.name !== 'site_web' && f.value.trim())
            .map(f => `${labelOf(f)} : ${f.value.trim()}`)
            .join('\n\n');
    }

    async function save(form) {
        const row = {};
        new FormData(form).forEach((v, k) => {
            if (v.trim()) row[k === 'site_web' ? 'p_hp' : `p_${k}`] = v.trim();
        });
        const res = await fetch(`${cfg.supabaseUrl}/rest/v1/rpc/${form.dataset.rpc}`, {
            method: 'POST',
            headers: { apikey: cfg.supabaseKey, 'Content-Type': 'application/json' },
            body: JSON.stringify(row)
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
    }

    // Sans base de données, ou si elle ne répond pas : le texte reste visible
    // et copiable, car un lien mailto échoue en silence sans messagerie.
    function offerEmail(form, msg, intro) {
        const text = emailText(form);
        const p = document.createElement('p');
        const link = document.createElement('a');
        const box = document.createElement('textarea');
        link.href = `mailto:${cfg.email}?subject=${encodeURIComponent(form.dataset.subject)}&body=${encodeURIComponent(text)}`;
        link.textContent = 'Ouvrir l’e-mail prêt à envoyer';
        p.append(`${intro} `, link, `, ou copiez ce texte et envoyez-le à ${cfg.email}.`);
        box.readOnly = true;
        box.value = text;
        box.setAttribute('aria-label', 'Texte de votre message');
        msg.replaceChildren(p, box);
    }

    document.querySelectorAll('form[data-rpc]').forEach(form => {
        const msg = form.querySelector('.msg');
        const button = form.querySelector('button');
        if (!cfg.supabaseUrl) button.textContent = 'Préparer l’e-mail';

        form.addEventListener('submit', async event => {
            event.preventDefault();
            msg.className = 'msg';
            if (!cfg.supabaseUrl) {
                offerEmail(form, msg, 'Rien n’est encore envoyé.');
                return;
            }
            button.disabled = true;
            try {
                await save(form);
                form.reset();
                msg.textContent = 'C’est bien reçu. Nous vous répondrons par e-mail.';
            } catch (err) {
                console.error(err);
                msg.classList.add('error');
                offerEmail(form, msg, 'L’envoi a échoué.');
            } finally {
                button.disabled = false;
            }
        });
    });
})();
