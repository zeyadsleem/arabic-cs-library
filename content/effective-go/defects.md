# effective-go: defects found during the terminology pass

Problems the terminology pass left in place. Each row is a fix for whoever does the content pass.

| page | what is wrong | suggested correction |
| --- | --- | --- |
| `content/effective-go/data--index.md` | The source's section title "Constructors and composite literals" has no Arabic rendering on the page. The glossary row that named it «منشئات وقيم مركّبة» was dropped, because no page carries that Arabic and a row the pages do not support asserts a translation the book never made. | Gloss the section title on the page in the shape the rest of the course uses, then add the glossary row back with the rendering the page settles on. |
| `content/effective-go/interfaces-and-types--index.md` | The source's section title "Interfaces and methods" has no Arabic rendering on the page. The glossary row that named it «واجهات ودوال» was dropped for the same reason: a reader searching for the phrase finds nothing. | Gloss the section title on the page, then add the row back. The page's own word for interfaces is «الواجهات», so the phrase has to be built from what the section actually says rather than from the English title. |
