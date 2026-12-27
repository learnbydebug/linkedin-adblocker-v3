//content.js - scan and hide "Promoted" posts
(function() {
    "use strict";
    const PROMOTED_TEXT = "Promoted";
    const DEFAULT_MAX_UP_STEPS = 6;

    function findPromotedLabel(root) {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
            acceptNode(node) {
                if (node.nodeValue && node.nodeValue.includes(PROMOTED_TEXT)) {
                    return NodeFilter.FILTER_ACCEPT;
                }
                return NodeFilter.FILTER_REJECT;
            },
        });
        const textNode = walker.nextNode();
        return textNode ? textNode.parentElement : null;
    }

    function findPostContainer(labelEl, maxUpSteps = DEFAULT_MAX_UP_STEPS) {
        let el = labelEl;
        let candidate = null;
        for (let i=0; i<maxUpSteps && el && el !== document.body; i++) {
            el = el.parentElement;
            if (el && el.textContent && el.textContent.length > 200) {
                candidate = el;
            }
        }
        return candidate || labelEl.parentElement || labelEl;
    }

    function hidePost(container) {
        if (!container) return false;
        if (container.style.display === "none") return false;
        container.style.display = "none";
        return true;
    }

    function removePromotedPosts(root = document.body) {
        const label = findPromotedLabel(root);
        if (!label) return false;
        const container = findPostContainer(label);
        return hidePost(container) ? true : false;
    }

    function startObserver(root = document.body) {
        let timer = null;
        const observer = new MutationObserver (() => {
            if (timer) clearTimeout(timer);
            timer = setTimeout(() => {
                removePromotedPosts(root);
            }, 100);
        });
        observer.observe(root, {childList:true, subtree:true});
        return observer;
    }

    //Start
    removePromotedPosts();
    startObserver();

})();

// Test exports - only when running in a jest environment (window.__TEST__ is set by jest.config.js)
if (typeof module !== 'undefined' && window.__TEST__) {
    window.__removePromotedPosts = removePromotedPosts;
    window.__findPromotedLabel = findPromotedLabel;
    window.__findPostContainer = findPostContainer;
}