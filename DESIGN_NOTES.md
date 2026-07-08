# AI Tools and Design Notes

## AI Tools Used

* **Angular CLI** was used to scaffold the project and generate the initial application structure.
* **GitHub Copilot** was used for code suggestions, autocompletion, and to speed up implementation, and write DESIGN_NOTES.md
* The **official Angular Material v20 documentation** was used as the primary reference for component APIs, syntax, and implementation patterns.
* **TheSportsDB API** was used as the data source for leagues and season badge information.

## Design Decisions

* Adopted a **component-based architecture** with reusable components and a dedicated service layer for API communication.
* Introduced a **constants file** for shared API endpoint values and separate **services** for HTTP requests and local storage cache management.
* Used a **card-based layout** to present leagues in a responsive and easy-to-scan format.
* Implemented **search** and **sport-based filtering** to improve discoverability without requiring additional navigation.
* Displayed season badge details on a **dedicated seasons page**, keeping the league listing focused and uncluttered.
* Added intuitive navigation with a **back button** to return from the seasons page to the leagues list.
* Included **loading indicators**, **empty states**, and **fallback UI** for missing data or images to improve the overall user experience.
* Cached league and season badge API responses in **localStorage** with a **30-minute TTL** to reduce unnecessary API calls while ensuring data is periodically refreshed.
* Updated the seasons page to cache only the season currently displayed (reduces unnecessary cached items).
* Kept the UI clean, responsive, and functional, prioritizing usability and maintainability.
