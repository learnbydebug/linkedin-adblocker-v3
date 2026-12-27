const fs = require('fs');
const path = require('path');

let removePromotedPosts, findPromotedLabel, findPostContainer;

beforeAll(() => {
    jest.isolateModules(() => {
        // Load the content.js file and extract the functions we want to test
        require('../content.js');
    });
    removePromotedPosts = window.__removePromotedPosts;
    findPromotedLabel = window.__findPromotedLabel;
    findPostContainer = window.__findPostContainer;
});

beforeEach(() => {
    // Clear the document body before each test
    document.documentElement.innerHTML = fs.readFileSync(
        path.join(__dirname, "../fixtures/linkedin.html"),
        "utf-8"
    );
});

describe("findPromotedLabel", () => {
    test("should find the promoted label", () => {
        const label = findPromotedLabel(document.body);
        expect(label).not.toBeNull();
        expect(label.textContent).toContain("Promoted");
    });
    
    test("should return null if no promoted label is found", () => {
        document.body.innerHTML = "<div>No promoted content here</div>";
        expect(findPromotedLabel(document.body)).toBeNull();
    });
});

describe("findPostContainer", () => {
    test("should find the post container for a promoted label", () => {
        const label = findPromotedLabel(document.body);
        const container = findPostContainer(label);
        expect(container).not.toBe(label);
        expect(container.textContent.length).toBeGreaterThan(200);
    });

    test("respects maxUpSteps and never returns body", () => {
        const label = findPromotedLabel(document.body);
        const container = findPostContainer(label, 1);
        expect(container).not.toBe(document.body);
    });
});

describe("removePromotedPosts", () => {
    test("should hide promoted posts", () => {
        const count = removePromotedPosts(document.body);
        expect(count).toBe(true);
        const hidden = Array.from(document.querySelectorAll("*")).filter(
            (el) => el.style.display === "none"
        );
        expect(hidden.length).toBeGreaterThanOrEqual(1);
    });

    test("is idempotent on repeated calls", () => {
        removePromotedPosts(document.body);
        const second = removePromotedPosts(document.body);
        expect(second).toBe(false);
    });
});