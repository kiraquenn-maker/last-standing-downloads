(async function () {
  const byId = (id) => document.getElementById(id);
  const set = (id, text) => { const el = byId(id); if (el) el.textContent = text || ''; };
  try {
    const url = new URL('latest.json', location.href);
    url.searchParams.set('v', String(Date.now()));
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const d = await response.json();
    if (d.downloadUrl) byId('downloadBtn').href = d.downloadUrl;
    set('btnVersion', d.version ? 'v' + d.version : '');
    set('versionLabel', d.version ? 'v' + d.version : 'последняя версия');
    set('dateLabel', d.dateLabel || d.date || '');
    set('sizeLabel', d.sizeLabel || 'Windows x64 · Portable');
    set('buildLabel', d.build ? 'build ' + d.build : '');
    set('newsVersion', d.version ? 'v' + d.version : '');
    if (d.releaseUrl) {
      byId('releaseLink').href = d.releaseUrl;
    }
    if (d.releasesUrl) byId('releasesLink').href = d.releasesUrl;
    if (d.file) set('fileName', d.file);
    if (d.sha256) set('sha', d.sha256);
    if (Array.isArray(d.notes) && d.notes.length) {
      const list = byId('notes');
      list.replaceChildren();
      for (const note of d.notes) {
        const li = document.createElement('li');
        li.textContent = String(note);
        list.appendChild(li);
      }
    }
  } catch (error) {
    console.warn('Не удалось загрузить latest.json; оставлены данные последнего релиза.', error);
  }
})();
