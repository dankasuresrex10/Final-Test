// ==UserScript==
// @name         BG1 Autoloader
// @namespace    https://dankasuresrex10.github.io/Final-Test/
// @version      0.3
// @description  Automatically loads the BG1 interface
// @author       Joel Bruick
// @match        https://dankasuresrex10.github.io/Final-Test/start.html
// @match        https://disneyworld.disney.go.com/vas/
// @match        https://disneyworld.disney.go.com/*/vas/
// @match        https://disneyland.disney.go.com/vas/
// @match        https://disneyland.disney.go.com/*/vas/
// @match        https://vqguest-svc-wdw.wdprapps.disney.com/application/v1/guest/getQueues
// @match        https://vqguest-svc.wdprapps.disney.com/application/v1/guest/getQueues
// @grant        none
// ==/UserScript==
'use strict';

const bg1Url = 'https://dankasuresrex10.github.io/Final-Test/';
if (window.location.href === bg1Url + 'start.html') {
  document.body.classList.add('autoload');
} else {
  document.open();
  document.write(
    `<!doctype html><meta name="theme-color" content="#0d0d0f"><meta name="color-scheme" content="dark"><link rel=stylesheet href="${bg1Url}bg1.css"><body>`
  );
  const script = document.createElement('script');
  script.type = 'module';
  script.src = bg1Url + 'bg1.js';
  document.head.appendChild(script);
}
