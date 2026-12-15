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

  /** The last element of the exercise that starts at this heading. */
  function groupEnd(heading) {
    var last = heading;
    var node = heading.nextElementSibling;
    while (node && node.tagName !== 'H2' && node.tagName !== 'H3') {
      last = node;
      node = node.nextElementSibling;
    }
    return last;
  }

  function copyBlock(heading, value) {
    var title = (heading.innerText || '').trim();
    var id = heading.id || '';
    var url = location.origin + pagePath() + (id ? '#' + id : '');
    return title + '\n' + id + '\n' + url + '\n\nإجابتي:\n' + (value.trim() || '(لم أكتب بعد)');
  }

  function copy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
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
    var block = build(heading);
    if (!block) return;
    // The draft sits under the question and above the answer, so the reader
    // writes before the page can tell them; on a judged exercise, which has no
    // answer, it sits at the end of the exercise.
    var end = groupEnd(heading);
    var answer = null;
    for (var node = heading.nextElementSibling; node && node !== end.nextElementSibling; node = node.nextElementSibling) {
      if (node.classList && node.classList.contains('answer')) {
        answer = node;
        break;
      }
    }
    if (answer) answer.parentNode.insertBefore(block, answer);
    else end.parentNode.insertBefore(block, end.nextElementSibling);
    heading.dataset.practice = '1';
  }

  function scan() {
    var content = document.querySelector('.reader-content');
    if (!content) return;
    if (!content.querySelector('.answer, .exercise-task')) return;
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
