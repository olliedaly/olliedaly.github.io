// Builds the projects table from repos.json.
// repos.json is rewritten every night by .github/workflows/deploy.yml with your current GitHub pins.
// To give a project a picture, put a GIF named after the repo in the gifs folder, e.g. gifs/dino_trm.gif

(async function () {
  var table = document.getElementById('repo-table');
  var fmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  var fmtLong = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  var data;
  try {
    var res = await fetch('repos.json', { cache: 'no-cache' });
    data = await res.json();
  } catch (e) {
    table.innerHTML = '<p class="loading">Sorry, my projects could not be loaded. <a href="https://github.com/olliedaly">See them on GitHub</a>.</p>';
    return;
  }

  var repos = data.repos || [];
  var newest = null;
  repos.forEach(function (r) { if (!newest || r.pushedAt > newest.pushedAt) newest = r; });

  if (data.updatedAt) {
    document.getElementById('updated').textContent = fmtLong.format(new Date(data.updatedAt));
  }

  table.innerHTML = '';
  repos.forEach(function (r) {
    var cell = el('div', 'repo');

    // Picture: gifs/<repo name>.gif, or the old broken-image box if there isn't one yet
    var pic = el('div', 'pic');
    var img = new Image();
    img.alt = r.name + ' preview';
    img.onerror = function () {
      pic.className = 'pic missing';
      pic.innerHTML = '';
      var icon = new Image(16, 16);
      icon.src = 'images/brokenimg.gif';
      icon.alt = '';
      pic.appendChild(icon);
      pic.appendChild(el('span', '', r.name + '.gif'));
    };
    img.src = 'gifs/' + encodeURIComponent(r.name) + '.gif';
    pic.appendChild(img);
    cell.appendChild(pic);

    var text = el('div', 'repo-text');
    var name = el('div', 'repo-name');
    var link = el('a', '', r.name);
    link.href = r.url || ('https://github.com/olliedaly/' + r.name);
    name.appendChild(link);
    if (newest && r.name === newest.name) {
      var nu = new Image();
      nu.src = 'images/new.gif';
      nu.alt = 'New';
      name.appendChild(nu);
    }
    text.appendChild(name);
    text.appendChild(el('p', 'repo-desc', r.description || 'No description yet.'));

    var meta = el('p', 'repo-meta');
    meta.appendChild(document.createTextNode('Language: '));
    meta.appendChild(el('b', '', r.language || 'Unknown'));
    if (r.pushedAt) meta.appendChild(document.createTextNode(' · Updated: ' + fmt.format(new Date(r.pushedAt))));
    text.appendChild(meta);

    cell.appendChild(text);
    table.appendChild(cell);
  });

  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }
})();
