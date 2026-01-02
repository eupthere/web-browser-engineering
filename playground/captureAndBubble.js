// NodeJS does not use tree structure for EventTarget like browser does.
// So we need jsdom to test capturing and bubbling phases.

import { JSDOM } from 'jsdom';

const { window } = new JSDOM();
const { document } = window;
const eventTarget = document.createElement('div');
document.body.appendChild(eventTarget);

const handler = (elementName) => (event) => {
  console.log(`${elementName} test event handler called`);
  console.log('eventPhase:', event.eventPhase);
};

window.addEventListener('test', handler('window-bubbling'), { capture: false });

document.addEventListener('test', handler('document-bubbling'), {
  capture: false,
});

eventTarget.addEventListener('test', handler('eventTarget-bubbling'), {
  capture: false,
});

window.addEventListener('test', handler('window-capturing'), { capture: true });

document.addEventListener('test', handler('document-capturing'), {
  capture: true,
});

eventTarget.addEventListener('test', handler('eventTarget-capturing'), {
  capture: true,
});

const event = new window.Event('test', { bubbles: true });
eventTarget.dispatchEvent(event);
