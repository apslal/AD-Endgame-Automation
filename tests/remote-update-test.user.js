// ==UserScript==
// @name         AD Endgame Remote Update Test
// @namespace    AD-Endgame-Remote-Update-Test
// @version      1.0.1
// @description  Safe update test on example.com only
// @match        https://example.com/*
// @grant        none
// @run-at       document-end
// @updateURL    https://raw.githubusercontent.com/apslal/AD-Endgame-Automation/update-test/tests/remote-update-test.meta.js
// @downloadURL  https://raw.githubusercontent.com/apslal/AD-Endgame-Automation/update-test/tests/remote-update-test.user.js
// ==/UserScript==
(() => {
  'use strict';
  const id = 'ad-remote-update-test';
  if (document.getElementById(id)) return;
  const el = document.createElement('p');
  el.id = id;
  el.textContent = 'AD remote update test: v1.0.1';
  (document.body || document.documentElement).prepend(el);
})();
