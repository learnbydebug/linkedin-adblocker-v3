Manifest
    v3 is the version chrome currently works with
    
    Permissions:
    scripting is the V3 permision that unlocks chrome.scripting.executeScript. Without it, background.js cannot inject anything.
    webNavigation unlocks the onCommitted event so we can react to SPA (Single Page Application) navigation. Without  it, chrome.webNavigation is undefined and the listener line throws at runtime.
    We do not request 'tabs' because this would grant read access to every tab's URL which is not needed in our case.

    host_permissions:
    V3 split permissions and host_permissions.
    This allows us to run the program under the origin "www.linkedin.com/*" 

    background.service_worker:
    worker sleeps when idle and wakes on events. OUr listentner 'background.js' is registered now at top level, so Chrome can wake the worker when the event fires.

    content_scripts:
    runs automatically on matching pages.
    document_idle fires after DOM parsing ad before load, i.e. after the page skeleton is filled and before user sees/scrolls.
    document_start would run before DOM exist which would return nothing. 
    document_end would be very late.
    document_idle is the sweeet spot.

    LinkedIn is SPA. Hence, content_scripts works on initial page load. With onpage scroll and dynamic DOM, background is triggered and new area is covered by contect_scripts again.


Background.js
    Chrome architecture dictates service workers can use extension API but cannot touch the DOM, hence this file is seperate file and content.js is separate which works with DOM and not API.

    webNavigation.onCommitted is global event (across whole browser) using if(details.url...) is defense-in-depth.

    console.debug and not console.error because this is expected beahviour, not failure. 
    .catch() instead of throw because display=== "none" is re-runable without harm.
    content script is IIFE (immediately invoked FUNCTION EXPRESSION) which is idempotent logic (can be re-run multiple times and gets same result)

    Top-Level = registered before any event delivery. Service workers are killed when idle. When Chrome wakes the worker to deliver onCommitted, it runs the top-level script first. 
    If the listener were registered inside an async function or a callback, the event would fire before the listener exists. 
