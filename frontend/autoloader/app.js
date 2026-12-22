// BuydoBit visual layer for PS5 WebKit AutoLoader v0.9.1.
// Presentation only: keep the upstream exploit, payload queue and console APIs untouched.
(function () {
  'use strict';

  var output = document.getElementById('console');
  if (!output || document.getElementById('loader')) return;

  function element(tag, id, parent, text) {
    var node = document.createElement(tag);
    node.id = id;
    if (typeof text === 'string') node.textContent = text;
    parent.appendChild(node);
    return node;
  }

  var config = window.WKAL_PAGE || {};
  var version = config.version || '0.9.1';

  var loader = element('main', 'loader', document.body);

  // Premium brand header: large logo and readable service description.
  var header = element('header', 'brandHeader', loader);
  var logoWrap = element('div', 'brandLogoWrap', header);
  var logo = element('img', 'brandLogo', logoWrap);
  logo.src = 'brand-logo.png';
  logo.alt = 'BuydoBit';

  var brandInfo = element('div', 'brandInfo', header);
  element('div', 'brandEyebrow', brandInfo, 'PLAYSTATION 5  /  CUSTOM AUTOLOADER');
  element('div', 'brandTitle', brandInfo, 'BAYDOBIT AUTOLOADER');
  element('div', 'brandServices', brandInfo, 'REPAIR  •  SELL  •  SERVICES');
  var persian = element(
    'div',
    'brandPersian',
    brandInfo,
    'تعمیرات تخصصی کنسول، فروش لوازم جانبی، خدمات گیمینگ'
  );
  persian.setAttribute('dir', 'rtl');
  persian.setAttribute('lang', 'fa');

  // Keep the upstream firmware badge, but place it in the header to avoid overlap.
  var firmwareHud = document.getElementById('hud');
  if (firmwareHud) brandInfo.insertBefore(firmwareHud, brandInfo.firstChild);

  var wrapper = element('div', 'logWrapper', loader);
  var logHeader = element('div', 'logHeader', wrapper);
  element('div', 'logTitle', logHeader, 'SYSTEM CONSOLE');
  element('div', 'logVersion', logHeader, 'WEBKIT ENGINE  •  v' + version);
  wrapper.appendChild(output);

  var progress = element('div', 'progressContainer', loader);
  progress.setAttribute('role', 'progressbar');
  progress.setAttribute('aria-valuemin', '0');
  progress.setAttribute('aria-valuemax', '100');
  var bar = element('div', 'progressBar', progress);
  var label = element('div', 'progressLabel', progress);

  document.title = 'BuydoBit AutoLoader v' + version;

  var footer = element('footer', 'footer', document.body);
  var contact = element('div', 'contactLine', footer);
  element('span', 'contactLabel', contact, 'BUYDOBIT SUPPORT');
  element('span', 'contactPhone', contact, '031-32216300');
  element('span', 'contactDivider', contact, '•');
  var site = element('a', 'contactSite', contact, 'www.BuydoBit.com');
  site.href = 'https://www.BuydoBit.com';

  var credits = element('div', 'creditsLine', footer);
  element('span', 'buildInfo', credits, 'BuydoBit AutoLoader v' + version +
    (config.buildTime ? '  •  Build ' + config.buildTime : ''));
  element('span', 'creditInfo', credits, 'Powered by the open-source PS5 WebKit AutoLoader project');

  var percent = 0;
  var finished = false;
  var sent = false;

  function update(next, message, state) {
    percent = Math.max(percent, next);
    bar.style.width = percent + '%';
    label.textContent = message;
    progress.setAttribute('aria-valuenow', String(percent));
    progress.setAttribute('aria-valuetext', message);
    progress.setAttribute('data-state', state || 'running');
  }

  update(0, 'Starting WebKit exploit...');

  function readLine(line) {
    var text = line.textContent || '';
    var error = /(?:^|\s)log-(?:error|minus)(?:\s|$)/.test(line.className);
    var summary = /queue finished: \d+\/\d+ completed, (\d+) failed/.exec(text);

    if (summary) {
      finished = true;
      if (Number(summary[1]) !== 0) update(percent, 'Autoload failed. See the log above.', 'error');
      else update(100, sent ? 'Autoload finished.' : 'Payloads finished.', 'done');
      return;
    }

    if (/queue stopped:/.test(text)) {
      finished = true;
      if (error) update(percent, 'Stopped. See the log above.', 'error');
      else if (/ELF loader is already accepting connections/.test(text))
        update(100, 'ELF loader already running. Nothing to do.', 'done');
      else update(percent, 'Stopped. See the log above.', 'stopped');
      return;
    }

    if (error) {
      update(percent, 'An error occurred. See the log above.', 'error');
      return;
    }
    if (finished) return;

    if (/Autoload: sent \d+ bytes/.test(text)) {
      sent = true;
      update(98, 'Finishing autoload...');
    } else if (/Staging and sending|Autoload: staging/i.test(text)) {
      update(95, 'Loading autoload payload...');
    } else if (/Wobkot Relapse completed|Created bin thread|kernel exploit complete, we are root/i.test(text)) {
      update(90, 'ELF loader ready...');
    } else if (/Achieved jailbreak|ps9_stage4.*PASS/i.test(text)) {
      update(80, 'Privileges ready...');
    } else if (/Achieved (?:unrestricted kernel RW|kernel ARW)|ps8_stage3.*PASS/i.test(text)) {
      update(65, 'Kernel read/write ready...');
    } else if (/Wobkot Relapse|===RELAPSE===|kernel exploit starting/i.test(text)) {
      update(40, 'Starting kernel exploit...');
    } else if (/Wobkot userland ready|Achieved ROP/i.test(text)) {
      update(30, 'WebKit ready...');
    } else if (/Achieved ARW/i.test(text)) {
      update(20, 'Preparing WebKit...');
    } else if (/Starting Wobkot userland/i.test(text)) {
      update(10, 'Starting WebKit exploit...');
    } else {
      var stage = /\bSTAGE\s*([0-5])\b/i.exec(text);
      if (stage) update(40 + Number(stage[1]) * 10, 'Running kernel exploit...');
    }
  }

  // Observe the existing upstream console; do not replace exploit or payload APIs.
  var observer = new MutationObserver(function (records) {
    var changed = [];

    function remember(node) {
      if (node.nodeType !== 1) node = node.parentNode;
      while (node && node.parentNode !== output) node = node.parentNode;
      if (node && changed.indexOf(node) < 0) changed.push(node);
    }

    records.forEach(function (record) {
      if (record.target === output) {
        for (var i = 0; i < record.addedNodes.length; i++) remember(record.addedNodes[i]);
      } else {
        remember(record.target);
      }
    });

    changed.forEach(readLine);
    while (output.children.length > 80) output.removeChild(output.firstElementChild);
    wrapper.scrollTop = wrapper.scrollHeight;
  });

  observer.observe(output, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['class']
  });
}());
