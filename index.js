document.addEventListener('DOMContentLoaded', () => {
    const ownerField = document.getElementById('ownerField');
    const repoField = document.getElementById('repoField');
    const submitButton = document.getElementById('submitButton');
    const copyButton = document.getElementById('copyButton');
    const responseField = document.getElementById('responseField');

    submitButton.addEventListener('click', async () => {
        const owner = ownerField.value.trim();
        const repo = repoField.value.trim();
        copyButton.disabled = true;
        if (!owner || !repo) {
            responseField.textContent = 'Bitte Repo-Ersteller und Repository eingeben.';
            return;
        }
        submitButton.disabled = true;
        responseField.textContent = 'Lädt…';
        try {
            const response = await fetch(`https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`, {
                headers: { Accept: 'application/vnd.github+json' }
            });
            if (!response.ok) throw new Error(`GitHub: ${response.status} ${response.statusText}`);
            const pre = document.createElement('pre');
            pre.textContent = JSON.stringify(await response.json(), null, 2);
            responseField.replaceChildren(pre);
            copyButton.disabled = false;
        } catch (error) {
            responseField.textContent = `Fehler: ${error.message}`;
        } finally {
            submitButton.disabled = false;
        }
    });

    copyButton.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(responseField.textContent);
            alert('Antwort wurde kopiert!');
        } catch (error) {
            alert(`Fehler beim Kopieren: ${error.message}`);
        }
    });
});
