//  Dark Mode toggle 
   
function toggleDark() {
  var checkbox = document.getElementById('darkToggleInput');
  var isDark = checkbox.Checked;
  document.body.classList.toggle('dark', isDark);
  document.getElementById('toggleText').textContent = isDark ? ' Light Mode' : ' Dark Mode';
  localStorage.setItem('ssvar-dark', isDark ? '1' : '0');
}

// when page load dark mode restore    
(function () {
  if (localStorage.getItem('ssvar-dark') === '1') {
    // add body Dark mode 
    document.body.classList.add('dark');
    
    var cd = document.getElementById('darkToggleInput');
    if (cd) cd.checked = true;

    // Text "light mode" add 
    var txt = document.getElementById('toggleText');
    if(txt) txt.textContent = 'Light Mode';
  }
})();

// character count update 
var lastTyped = null;

function onType() {
  var txt = document.getElementById('mainText').value;
  var count = txt.length;

  /* Character count live */
  document.getElementById('charCount').textContent =
    count + ' char' + (count !== 1 ? 's' : '');

  /* Status "Saved" ma update garne */
  document.getElementById('statusMsg').textContent = 'Saved';
  document.getElementById('statusDot').style.color = 'var(--status-green)';

  lastTyped = new Date();
  updateTimeAgo();
}

function updateTimeAgo() {
  if (!lastTyped) return;
  var diff = Math.floor((new Date() - lastTyped) / 1000);
  var label =
    diff < 5   ? 'Just now' :
    diff < 60  ? diff + ' seconds ago' :
    Math.floor(diff / 60) + ' min ago';
  document.getElementById('timeAgo').textContent = label;
}

/* every 5 second time update */
setInterval(updateTimeAgo, 5000);

/*Copy button —clipboard ma text copy */
function copyText() {
  var txt = document.getElementById('mainText').value;
  if (!txt.trim()) { showToast('Nothing to copy!'); return; }

  navigator.clipboard.writeText(txt)
    .then(function () { showToast('Copied to clipboard!'); })
    .catch(function () { showToast('Copy failed — try manually.'); });
}

/* Download button — .txt file download  --- */
function downloadText() {
  var txt = document.getElementById('mainText').value;
  if (!txt.trim()) { showToast('Nothing to download!'); return; }

  var blob = new Blob([txt], { type: 'text/plain' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'savr-note.txt';
  a.click();
  showToast('Downloaded!');
}

/* --- Links button — (demo) link generate --- */
function generateLink() {
  var txt = document.getElementById('mainText').value;
  if (!txt.trim()) { showToast('Type something first!'); return; }
  showToast('Link copied! (demo)');
}

/* Upload button — .txt file upload  */
function uploadFile() {
  var inp = document.createElement('input');
  inp.type = 'file';
  inp.accept = '.txt,.md';

  inp.onchange = function (e) {
    var file = e.target.files[0];
    if (!file) return;

    var reader = new FileReader();
    reader.onload = function (ev) {
      document.getElementById('mainText').value = ev.target.result;
      onType(); /* Character count update garne */
      showToast('File loaded: ' + file.name);
    };
    reader.readAsText(file);
  };

  inp.click();
}

/* Discover accordion — click garda open/close */
var discoverOpen = true;

function toggleDiscover() {
  discoverOpen = !discoverOpen;
  var el = document.getElementById('discoverItems');
  el.style.maxHeight = discoverOpen ? el.scrollHeight + 'px' : '0';
  el.style.overflow = 'hidden';
  document.querySelector('.discover-head').textContent =
    'Discover more ' + (discoverOpen ? '▾' : '▸');
}

var toastTimer;

function showToast(msg) {
  var t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2500);
}