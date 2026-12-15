# Web Development

Diploma-level HTML, CSS, JavaScript, jQuery, and XML practice examples organized by subject folder. I created this repository to practice building individual web pages and client-side behavior cleanly before combining them into larger apps.

## Folder Layout and Working Files

- `HTML/` — Main diploma practicals (`HelloWorld.html`, `BasicHTMLTags.html`, `AnchorTag.html`, `Lists.html`, `Tables.html`, `Forms.html`) plus preserved subfolder starters (`Basic-HTML-Tags/student-profile.html`, `HTML-Forms/feedback-form.html`).
- `CSS/` — Main diploma practicals (`TextColor.html`, `BackgroundColor.html`, `Borders.html`, `SimpleBox.html`, `SelectorsDemo.html`) plus `Box-Properties/card-box-model.html` and `card-box-model.css`.
- `JavaScript/` — Main diploma practicals (`HelloWorld.html`, `Addition.html`, `EvenOrOdd.html`, `Factorial.html`, `BasicFunctions.html`) plus `DOM-Methods/counter.html` and `counter.js`.
- `jQuery/` — Main diploma practicals (`HideShow.html`, `ChangeText.html`, `ChangeColor.html`, `FadeSlideDemo.html`) plus `Event-Handling/toggle-note.html`.
- `XML/` — Main diploma practicals (`StudentDetails.xml`, `BookDetails.xml`, `MultipleStudents.xml`) plus `XML-Document-Rules/student-record.xml`.

## How to Run and Check Locally

- **HTML / CSS / JavaScript / jQuery files:** Open any `.html` file directly in a desktop browser (Firefox, Chrome, or Edge). Keep linked `.css` and `.js` files in the same folder. Notice `jQuery/` examples load jQuery from `code.jquery.com`, so an internet connection is needed for CDN script execution in the browser.
- **JavaScript syntax check (optional):**
  ```bash
  node --check JavaScript/DOM-Methods/counter.js
  ```
- **XML well-formedness check (via Python):**
  ```bash
  python -c "import xml.etree.ElementTree as ET; ET.parse('XML/StudentDetails.xml')"
  ```

## Notes

- Beginner Diploma CSE practical files live directly inside the main language folders (`HTML/`, `CSS/`, `JavaScript/`, `jQuery/`, `XML/`) without duplicating code across empty sub-topic placeholders.
- Existing topic directories and original starter files are preserved intact.
