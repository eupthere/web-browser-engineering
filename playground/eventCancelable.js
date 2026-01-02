// make an event target
// EventTarget implements WebAPI's EventTarget interface
const eventTarget = new EventTarget();

// put test event handler to the event target
// put preventDefault call in the test event handler
// put some console logs to inspect if the event is cancaleable
eventTarget.addEventListener('test', (event) => {
  console.log('test event handler called');
  console.log('event.cancelable:', event.cancelable);
  console.log('event.defaultPrevented (before):', event.defaultPrevented);
  event.preventDefault();
  console.log('event.defaultPrevented (after):', event.defaultPrevented);
});

// make a cancelable event
const cancelableEvent = new Event('test', { cancelable: true });

// make a non-cancelable event (for comparison)
const nonCancelableEvent = new Event('test', { cancelable: false });

// dispatch the cancelable event to the event target
console.log('Dispatching cancelable event:');
const cancelableResult = eventTarget.dispatchEvent(cancelableEvent);
console.log('dispatchEvent returned:', cancelableResult);
console.log('---');

// dispatch the non-cancelable event to the event target
console.log('Dispatching non-cancelable event:');
const nonCancelableResult = eventTarget.dispatchEvent(nonCancelableEvent);
console.log('dispatchEvent returned:', nonCancelableResult);

