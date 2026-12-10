// AI Log

//Back-End Development
Claude Commands


// Front-End Development
//Search Page
VS Code Agent
Command: Look through the PodLog Wireframe PDFs and note the styles for each page
    It summarized style findings by reviewing the PDF wireframes.

Command: Apply some styling to the Search page according to the Search page wireframe. Ask before implementing anything.
    AI changed our stylesheet and search.ejs page to match stylings reviewed in wireframe. Ran npm commands to ensure server.js still functioned. Accepted changes.


// Landing/Home Page
VS Code Agent
Adapted from the Friends Dashboard page in wireframe
Command: now create the Friends dashboard page from the wireframe into landingpage.ejs. where it says "Podcasts," draw podcast titles, studios, and images from the API and if there is no content, put the message "Connect with your friends to see their podcasts!" under "What Your Friends Have Been Listening To", and "Log some podcasts to see new content!" on "New Episodes from Your Followed Podcasts." Ask me before implementing anything.
    AI changed our stylesheet and landingpage.ejs to match stylings reviewed in wireframe. Accepted changes.
    Did suggest back-end adjustment in server.js, lines 45-56, so that this page properly pulled from API data.

Command: On the landing page, can you remove the arrows at the end of each recommendation bar, and instead randomize podcast cards and make them slowly endlessly scroll to the left?
    

// Profile Page
VS Code Agent
Adapted from Wireframe
Command: Build a profile page based on the page 5 on the wireframe (where it says Display Name) - users should see their profile picture and username on the main page and any podcasts they add to their page. Ask me before implementing any changes.
    Updated the page, added placeholder elements (profile picture, username, bio, follower counts, etc).