Baseline Check for Landing Page

| Check | Result |
|---|---|
| Lighthouse accessibility score |95|
| Lighthouse failed audits | PodLog Logo too low contrast  |
| WAVE errors |1 Error (Skip to main content link doesn't have destination |
| WAVE contrast errors | 1 Contrast Error (PodLog Text Logo) |
| WAVE alerts |3 Alerts (Redunant Link of Home Header and PodLog Text, Planet Money Cover Art has duplicate cover text, Page does not have a first level heading |
| Keyboard test (notes) | Arrow Test does not work|
| 200% zoom and 320px test (notes) | Passed |
|HTML validator errors | 

Needs This document has heading elements but none of them has a computed heading level of 1.
From line 30, column 13; to line 30, column 37

          <h2 id="friends-heading">What Y 

Contrast pairs checked

| Text color | Background color | Ratio | Pass or fail (4.5:1 normal, 3:1 large) |
|---|---|---|---|
|D34A24 (PodLog Logo) | FDF4D1| 3.98 | Fail |
|000000 (Search) |FFAF00 |11.38 | Pass|
|992800 (Arrow)|FDF4D1 | 7.16|Pass |

Baseline Check for Search

| Check | Result |
|---|---|
| Lighthouse accessibility score | 95 |
| Lighthouse failed audits | PodLog Logo |
| WAVE errors |0 |
| WAVE contrast errors |1, cannot find. Best guess its the text over the darker part of the stripes |
| WAVE alerts | (On Podcast titles) A heading level is skipped (e.g., an <h1> is followed by an <h3>, with no intermediate <h2>). Note that an <h1> is not required to be the first heading within the document. |
| Keyboard test (notes) |Pass |
| 200% zoom and 320px test (notes) |Pass |
| HTML validator errors | 

Error: Bad value for attribute src on element img: Must be non-empty.

From line 199, column 21; to line 199, column 39

          <img src="" alt="">↩     

Error: The heading h3 (with computed level 3) follows the heading h1 (with computed level 1), skipping 1 heading level.

From line 44, column 21; to line 44, column 24

          <h3>Planet|

Contrast pairs checked

| Text color | Background color | Ratio | Pass or fail (4.5:1 normal, 3:1 large) |
|---|---|---|---|
| D34A24 (Podcast Title)| FFF4CC|3.99 |Fail |
|11111 | 3C7E72 (Teal Stripe)|3.97 | Fail |
|11111 | 992800 (Dark Red Stipe|2.65 |Fail |
|11111 | D34A24 (Light Red|4.77 |Pass |


Baseline Check for Profile

| Check | Result |
|---|---|
| Lighthouse accessibility score | 95 |
| Lighthouse failed audits | PodLog Logo Contrast|
| WAVE errors | 1, Broken Skip Link|
| WAVE contrast errors | 1, PodLog Logo|
| WAVE alerts |6 Heading Miscommunciations |

| Keyboard test (notes) |Pass |
| 200% zoom and 320px test (notes) | Pass|
| HTML validator errors | |

Error: The aria-label attribute must not be specified on any div element unless the element has a role value other than caption, code, deletion, emphasis, generic, insertion, paragraph, presentation, strong, subscript, or superscript.

From line 36, column 13; to line 36, column 66

          <div class="profile-stats" aria-label="Social counts">↩     

Error: The aria-label attribute must not be specified on any div element unless the element has a role value other than caption, code, deletion, emphasis, generic, insertion, paragraph, presentation, strong, subscript, or superscript.

From line 40, column 13; to line 40, column 71

          <div class="profile-actions" aria-label="Profile sections">↩     

Warning: Article lacks heading. Consider using h2-h6 elements to add identifying headings to all articles.

From line 52, column 25; to line 52, column 58

          <article class="favorite-podcast">↩     

Warning: This document has heading elements but none of them has a computed heading level of 1.

From line 30, column 21; to line 30, column 24

          <h2>Displa

Contrast pairs checked

| Text color | Background color | Ratio | Pass or fail (4.5:1 normal, 3:1 large) |
|---|---|---|---|
|992800 | FBE8B6 (Podcast Background)| 6.5 | Pass |


Updated Landing Page

| Check | Result |
|---|---|
| Lighthouse accessibility score | |
| Lighthouse failed audits | |
| WAVE errors | |
| WAVE contrast errors | |
| WAVE alerts | |
| HTML validator errors | |
| Keyboard test (notes) | |
| 200% zoom and 320px test (notes) | |

Contrast pairs checked

| Text color | Background color | Ratio | Pass or fail (4.5:1 normal, 3:1 large) |
|---|---|---|---|
| | | | |
| | | | |
| | | | |

Updated Search

| Check | Result |
|---|---|
| Lighthouse accessibility score | |
| Lighthouse failed audits | |
| WAVE errors | |
| WAVE contrast errors | |
| WAVE alerts | |
| HTML validator errors | |
| Keyboard test (notes) | |
| 200% zoom and 320px test (notes) | |

Contrast pairs checked

| Text color | Background color | Ratio | Pass or fail (4.5:1 normal, 3:1 large) |
|---|---|---|---|
| | | | |
| | | | |
| | | | |

Updated Profile

| Check | Result |
|---|---|
| Lighthouse accessibility score | |
| Lighthouse failed audits | |
| WAVE errors | |
| WAVE contrast errors | |
| WAVE alerts | |
| HTML validator errors | |
| Keyboard test (notes) | |
| 200% zoom and 320px test (notes) | |

Contrast pairs checked

| Text color | Background color | Ratio | Pass or fail (4.5:1 normal, 3:1 large) |
|---|---|---|---|
| | | | |
| | | | |
| | | | |

ARIA notes 
|---|
| Header: Primary Navigation aria label|
| Home: Aria labelled by for recommendations and trending podcasts|
| Home: Aria hidden for both podcast sliders |
| Profile: "No podcast cover art available" aria label"|
| Profile: Rating score aria label|
| Profile: Aria labelled by for profile name, favorites, and recently logged podcasts|
| Profile: Aria hidden for star elements in podcast rating |
| Search: "Search for podcasts by title" aria label for placeholder text|
| Search: aria label for search button|
| Search: aria hidden for background stripes and search icon (magnifying glass)|


