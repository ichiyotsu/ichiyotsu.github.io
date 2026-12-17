(() => {
  'use strict';
  if (new URLSearchParams(location.search).get('font-preview') !== '1') return;
  const title = document.querySelector('.product-music #product-title');
  if (!title || !('FontFace' in window)) return;

  const ui = document.createElement('div');
  ui.className = 'local-title-font';
  ui.setAttribute('role', 'region');
  ui.setAttribute('aria-label', '本地字体试字');
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = '选本地字体';
  const reset = document.createElement('button');
  reset.type = 'button';
  reset.textContent = '还原';
  reset.hidden = true;
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.ttf,.otf,.woff,.woff2';
  input.hidden = true;
  const status = document.createElement('span');
  status.setAttribute('role', 'status');
  const initial = '只在本机试字，不上传。';
  status.textContent = initial;
  ui.append(input, button, reset, status);
  document.body.append(ui);

  let current = null;
  let revision = 0;
  button.addEventListener('click', () => input.click());
  reset.addEventListener('click', () => {
    ++revision;
    if (current) document.fonts.delete(current);
    current = null;
    title.style.removeProperty('font-family');
    status.textContent = initial;
    reset.hidden = true;
    button.focus();
  });
  input.addEventListener('change', async () => {
    const file = input.files[0];
    input.value = '';
    if (!file) return;
    const run = ++revision;
    if (file.size < 4 || file.size > 30 * 1024 * 1024) {
      status.textContent = '请选择 30 MB 以内的字体文件。';
      return;
    }
    status.textContent = '正在本机读取…';
    try {
      const candidate = new FontFace('TokiTitleLocal' + run, await file.arrayBuffer());
      await candidate.load();
      if (run !== revision) return;
      document.fonts.add(candidate);
      if (current) document.fonts.delete(current);
      current = candidate;
      title.style.setProperty('font-family', candidate.family + ', "TokiMusic Title Hand", sans-serif');
      status.textContent = '当前试字：' + file.name;
      reset.hidden = false;
    } catch {
      if (run === revision) status.textContent = '字体读不了。请选原始 TTF、OTF 或 WOFF 文件。';
    }
  });
})();
