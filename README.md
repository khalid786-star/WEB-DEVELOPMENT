# Web Development

Diploma-level HTML, CSS, JavaScript, jQuery, and XML practice examples organized by subject folder. I created this repository to practice building individual web pages and client-side behavior cleanly before combining them into larger apps.

## Folder Layout and Working Files

- `HTML/` — 26 topic folders covering basic tags, headings, lists, links, tables, images, forms, input elements, frames, `<iframe>`, semantic structure, and media tags.
- `CSS/` — 14 topic folders covering inline/internal/external CSS, selectors, typography, colors, backgrounds, borders, box model, positioning, and display properties.
- `JavaScript/` — 20 topic folders covering variables, functions, built-in objects (`Math`, `Date`, `String`, `Number`, `Boolean`), arrays, sorting/searching, and DOM interaction.
- `jQuery/` — 25 topic folders covering jQuery setup, selectors, events, effects (`hide`/`show`, `fade`, `slide`, `animate`), DOM manipulation, chaining, and filtering.
- `XML/` — 5 topic folders covering XML rules, document structure, declarations, DTD, and XML Schema (XSD).

## How to Run and Check Locally

- **HTML / CSS / JavaScript / jQuery files:** Open any `.html` file directly in a desktop browser (Firefox, Chrome, or Edge). Keep linked `.css` and `.js` files in the same folder. Notice `jQuery/` examples load jQuery from `code.jquery.com`, so an internet connection is needed for CDN script execution in the browser.
- **JavaScript syntax check (optional):**
  ```bash
  node --check JavaScript/DOM-Methods/counter.js
  ```
- **XML well-formedness check (via Python):**
  ```bash
  python -c "import xml.etree.ElementTree as ET; ET.parse('XML/XML-Document-Rules/student-record.xml')"
  ```

## Notes

- All leaf topic folders across `HTML/`, `CSS/`, `JavaScript/`, `jQuery/`, and `XML/` contain standalone diploma-level examples.
- Original starter files (`HTML/Basic-HTML-Tags/student-profile.html`, `HTML/HTML-Forms/feedback-form.html`, `CSS/Box-Properties/card-box-model.*`, `JavaScript/DOM-Methods/counter.*`, `jQuery/Event-Handling/toggle-note.html`, and `XML/XML-Document-Rules/student-record.xml`) are preserved intact.
