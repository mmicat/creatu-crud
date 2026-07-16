# Web Development Project 7 - Creatu Team Builder

Submitted by: **Mira Ismail**

This web app: **allows users to hatch, collect, and manage a team of creatures from the Rescreatu universe. Built with React and Supabase, it features full CRUD operations, dynamic character rendering, and a custom galactic glassmorphism UI.**

Time spent: **2** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **The web app contains a page that features a create form to add a new creatu/pet**
  - Users can name the creatu/pet
  - Users can set the creatu/pet’s attributes by clicking on one of several values
- [x] **The web app includes a summary page of all the user’s added creatu/petse**
  - The web app contains a summary page dedicated to displaying all the creatu/pets the user has made so far
  - The summary page is sorted by creation date such that the most recently created creatu/pets appear at the top
- [x] **A previously created creatu/pet can be updated from the list of creatu/pets in the summary page**
  - Each creatu/pet has an edit button that will take users to an update form for the relevant creatu/pet
  - Users can see the current attributes of their creatu/pet on the update form
  - After editing the creatu/pet's attribute values using the form, the user can immediately see those changes reflected in the update form and on the summary page
- [x] **A previously created creatu/pet can be deleted from the creatu/pet list**
  - Using the edit form detailed in the previous _creatu/pets can be updated_ feature, there is a button that allows users to delete that creatu/pet
  - After deleting a creatu/pet, the creatu/pet should no longer be visible in the summary page
- [x] **Each creatu/pet has a direct, unique URL link to an info page about them**
  - Clicking on a creatu/pet in the summary page navigates to a detail page for that creatu/pet
  - The detail page contains extra information about the creatu/pet not included in the summary page
  - Users can navigate to to the edit form from the detail page

The following **optional** features are implemented:

- [x] A creatu/pet can be given a category upon creation which restricts their attribute value options
  - We implemented "Origin Planet" which dynamically restricts the "Species" dropdown to only show creatures native to that planet.
- [x] A section of the summary page, displays summary statistics about a user’s crew on their crew page
  - Displays Total Hatched and Planets Discovered at the top of the gallery.
- [x] The summary page displays a custom “success” metric about a user’s crew which changes the look of the creatu/pet list
  - Displays a "Galactic Exploration Readiness" metric that changes color and tier based on the variety of planets the user's crew originates from.

The following **additional** features are implemented:

- [x] Added dynamic rendering of actual Rescreatu PNGs based on the selected species.
- [x] Added dynamically generated world lore in the Details view based on the creature's planet of origin.

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<img src='https://i.imgur.com/f1JLXZy.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />
<https://i.imgur.com/f1JLXZy.gif>

GIF created with Snip & Sketch for Windows 11

## Notes

Built with React, Vite, React Router, and Supabase.

## Disclaimer & Assets

All character images, terminology, and lore related to "Creatu" and "Rescreatu" are the property of Truelight Media. The assets and themes in this project are used strictly for **personal and academic, non-commercial purposes** to fulfill a web development assignment.

## License

    Copyright [2026] [Mira Ismail]

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
