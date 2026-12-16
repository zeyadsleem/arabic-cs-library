/*!
 * arabic-practice — a scratch box for every exercise, and one control that
 * copies the exercise with the reader's own answer.
 *
 * Why it exists: the exercises are solved on the reader's machine, not on the
 * page (there is no runner, by decision), and the answer is reviewed off the
 * site. So the page keeps the one thing that has nowhere else to live: the
 * draft, saved in this browser, and a copy button that turns it into a block
 * the reader can paste into the chat with the exercise it belongs to.
 *
 * Scope: pages under /book/ that carry an exercise marker (.answer or
 * .exercise-task). Every h3 on such a page is one exercise, and its id is the
 * exercise id the copy block carries.
 *
 * Storage: localStorage, per exercise, on this device only. Nothing is sent
 * anywhere: the site is static and has no server to send it to.
 */
(function () {
  'use strict';

  var STORE = 'arabic-cs-library:practice:';
  var SAVE_DELAY = 400;
  var COPY_TIMEOUT = 1200;

  function pagePath() {
    return location.pathname;
  }

  function keyFor(id) {
    return STORE + pagePath() + '#' + id;
  }

  function read(id) {
    try {
      return window.localStorage.getItem(keyFor(id)) || '';
    } catch (e) {
      return '';
    }
  }

  function write(id, value) {
    try {
      if (value) window.localStorage.setItem(keyFor(id), value);
      else window.localStorage.removeItem(keyFor(id));
      return true;
    } catch (e) {
      return false;
    }
  }

  /** The elements of the exercise that starts at this heading. */
  function groupNodes(heading) {
    var nodes = [];
    var node = heading.nextElementSibling;
    while (node && node.tagName !== 'H2' && node.tagName !== 'H3') {
      nodes.push(node);
      node = node.nextElementSibling;
    }
    return nodes;
  }

  function copyBlock(heading, value) {
    var title = (heading.innerText || '').trim();
    var id = heading.id || '';
    var url = location.origin + pagePath() + (id ? '#' + id : '');
    return title + '\n' + id + '\n' + url + '\n\nإجابتي:\n' + (value.trim() || '(لم أكتب بعد)');
  }

  /** The textarea and execCommand path: what runs when the async API is absent,
   *  refuses, or does not answer in time. Synchronous, so it always settles. */
  function copyByCommand(text) {
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy') ? resolve() : reject(new Error('copy failed'));
      } catch (error) {
        reject(error);
      } finally {
        document.body.removeChild(area);
      }
    });
  }

  /** Copy, always settling. The async API gets COPY_TIMEOUT to answer; if it has
   *  not answered by then, or it refuses or throws, the command path takes over.
   *  A browser where writeText never settles - an undecided permission, a headless
   *  session - must still leave the reader with an answer on the page, never a
   *  click that appears to do nothing. */
  function copy(text) {
    if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
      return copyByCommand(text);
    }
    return new Promise(function (resolve, reject) {
      var settled = false;
      var timer = window.setTimeout(function () {
        if (settled) return;
        settled = true;
        copyByCommand(text).then(resolve, reject);
      }, COPY_TIMEOUT);
      function finish(ok) {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        if (ok) {
          resolve();
          return;
        }
        copyByCommand(text).then(resolve, reject);
      }
      try {
        navigator.clipboard.writeText(text).then(
          function () { finish(true); },
          function () { finish(false); }
        );
      } catch (error) {
        finish(false);
      }
    });
  }

  function build(heading) {
    var id = heading.id;
    if (!id) return;

    var wrap = document.createElement('div');
    wrap.className = 'practice';

    var label = document.createElement('p');
    label.className = 'practice__label';
    label.textContent = 'مسوّدتك';

    var input = document.createElement('textarea');
    input.className = 'practice__input';
    input.rows = 6;
    input.dir = 'auto';
    input.spellcheck = false;
    input.setAttribute('aria-label', 'مسوّدة إجابة التمرين');
    input.placeholder = 'اكتب إجابتك هنا. تُحفظ في متصفحك وحده، ولا تُرسل إلى أي مكان.';
    input.value = read(id);

    var bar = document.createElement('div');
    bar.className = 'practice__bar';

    var copyButton = document.createElement('button');
    copyButton.type = 'button';
    copyButton.className = 'practice__copy';
    copyButton.textContent = 'انسخ التمرين وإجابتي';

    var status = document.createElement('span');
    status.className = 'practice__status';
    status.setAttribute('aria-live', 'polite');

    var timer = null;
    var saved = null;
    input.addEventListener('input', function () {
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        var ok = write(id, input.value);
        status.textContent = ok ? 'محفوظ' : 'تعذّر الحفظ في هذا المتصفح';
        window.clearTimeout(saved);
        saved = window.setTimeout(function () {
          status.textContent = '';
        }, 1600);
      }, SAVE_DELAY);
    });

    copyButton.addEventListener('click', function () {
      copy(copyBlock(heading, input.value)).then(
        function () {
          status.textContent = 'اتنسخ';
          window.clearTimeout(saved);
          saved = window.setTimeout(function () {
            status.textContent = '';
          }, 2200);
        },
        function () {
          status.textContent = 'تعذّر النسخ. حدّد النص وانسخه يدويًا.';
        }
      );
    });

    bar.appendChild(copyButton);
    bar.appendChild(status);
    wrap.appendChild(label);
    wrap.appendChild(input);
    wrap.appendChild(bar);
    return wrap;
  }

  function place(heading) {
    var nodes = groupNodes(heading);
    var answer = null;
    var last = null;
    for (var index = 0; index < nodes.length; index += 1) {
      var node = nodes[index];
      last = node;
      if (!answer && node.classList && node.classList.contains('answer')) answer = node;
    }

    var block = build(heading);
    if (!block) return;
    // The draft sits under the question and above the answer, so the reader
    // writes before the page can tell them; on a judged exercise, which has no
    // answer, it sits at the end of the exercise.
    if (answer) answer.parentNode.insertBefore(block, answer);
    else if (last) last.parentNode.insertBefore(block, last.nextElementSibling);
    else heading.parentNode.insertBefore(block, heading.nextElementSibling);
    heading.dataset.practice = '1';
  }

  /** Only a book page can carry an exercise; everywhere else this is a no-op. */
  function onBookPage() {
    return location.pathname.indexOf('/book/') !== -1;
  }

  /** An exercise page says so in its own title, which is what tells it apart
   *  from a lesson that happens to carry a note. */
  function isExercisePage() {
    return /تمارين|exercises/i.test(document.title || '');
  }

  function scan() {
    if (!onBookPage()) return;
    if (!isExercisePage()) return;
    var content = document.querySelector('.reader-content');
    if (!content) return;
    if (!content.querySelector('.answer, .exercise-task, .note')) return;
    var headings = content.querySelectorAll('h3');
    for (var index = 0; index < headings.length; index += 1) {
      var heading = headings[index];
      if (heading.dataset.practice === '1') continue;
      place(heading);
    }
  }

  function start() {
    scan();
    var pending = null;
    var observer = new MutationObserver(function () {
      // Outside a book page nothing is scheduled at all: the observer stays
      // connected to catch a client-side navigation into a book, and costs one
      // string test until then.
      if (!onBookPage()) return;
      window.clearTimeout(pending);
      pending = window.setTimeout(scan, 200);
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
