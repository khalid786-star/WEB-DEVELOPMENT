# Web Development

Diploma-level HTML, CSS, JavaScript, jQuery, and XML practice examples organized by subject folder. I created this repository to practice building individual web pages and client-side behavior cleanly before combining them into larger apps.

## Folder Layout and Working Files

- `HTML/` — Starter webpage structure (`Basic-HTML-Tags/student-profile.html`) and a lab feedback form using labels, `<select>`, and `<textarea>` (`HTML-Forms/feedback-form.html`).
- `CSS/` — Box model card demonstration with separate styling (`Box-Properties/card-box-model.html` and `Box-Properties/card-box-model.css`).
- `JavaScript/` — Interactive DOM counter separated into markup and script (`DOM-Methods/counter.html` and `DOM-Methods/counter.js`).
- `jQuery/` — Click event toggle using `$(document).ready()` (`Event-Handling/toggle-note.html`).
- `XML/` — Well-formed student data file (`XML-Document-Rules/student-record.xml`).

## How to Run and Check Locally

- **HTML / CSS / JavaScript / jQuery files:** Open any `.html` file directly in a desktop browser (Firefox, Chrome, or Edge). Keep linked `.css` and `.js` files in the same folder. Notice `jQuery/Event-Handling/toggle-note.html` loads jQuery from `code.jquery.com`, so an internet connection is needed for that single page.
- **JavaScript syntax check (optional with Node.js):**
  ```bash
  node --check JavaScript/DOM-Methods/counter.js
  ```
- **XML well-formedness check (via Python):**
  ```bash
  python -c "import xml.etree.ElementTree as ET; ET.parse('XML/XML-Document-Rules/student-record.xml')"
  ```

## Current Limitations & Future Plans

- Most subtopics (such as `Frames-and-Frameset`, `CSS/Position-Properties`, and `jQuery/jQuery-Effects`) are directory placeholders ready for future lab exercises.
- Planned next additions include responsive flexbox page layouts, form validation scripts, and XML XSD/DTD schema examples.
