# webdev_podlog

<h2>Assignment 2 - Express Routing + CRUD Operations using SQLite Database.</h2>
<h3>Deliverable 3 - Routing and Middleware configuration (15 Points)</h3>
<p>For this deliverable, you will focus on implementing the necessary middleware needed to configure and route your application. Feel free to refer back to the node.js presentation for code samples and an explanation of concepts.</p>

<p>Middleware is implemented for static files such as images, pdf's, etc (2 points)</p>
<p>Middleware is implemented for view templating engine (2 points)</p>
<p>Middleware configured to parse JSON data and interpret form data. Implement the following code below to meet requirement. (2 points)</p>
 // parse application/json
app.use(express.json());

// For parsing application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));
<p>Application has a minimum of 5 routes implemented</p>
<p>A minimum of three routes should accept data. Both the GET and POST methods will need to be represented in your routing functions (5 points)</p>
<p>At a minimum one route should make a call to an external REST API</p>
<p>A minimum of three routes should render data back to the client/user interface. (4 points)</p>
<p>At a minimum one route should return JSON data from external REST API to the interface</p>
<h3>Deliverable 4 - Database implementation (15 Points)</h3>
<p>Your application contains a file titled "database.js" and all of your SQL queries are listed and identified. (2 points)</p>
<p>Your database.js file contains a minimum of 4 queries that represent the Create, Retrieve, Update and Delete (CRUD) functionality. (8 points)</p>
<p>Database queries are represented within the routes and perform CRUD operations. (2 points)</p>
<p>SQLite Database file is included within the project folder (3 points)</p>

<h1>Assignment 1</h1>

<h2>Team Name</h2>
<p>The MupGits</p>

<h2>Name of Application</h2
<p>PodLog</p>


<h2>Application Description</h2>
<p>PodLog is a social-cataloging app for podcasts. Users can connect with friends, rate and share individual episodes or podcasts, find recommendations, and list and track what they're listening to.</p>
<ul>
  <li>Randomizer for recommendations for podcasts with API integration for data.</li>
  <li>Build out the social connection portion, user accounts, profiles, etc.</li>
  <li>Database and user profile tracking for current and finished, listening states.</li>
</ul>

<h2>Purpose</h2>
<p>There are a few similar apps that already exist, like Podchaser and Goodpods, but they are both listening platforms with social features, whereas this app will be solely focused on tracking and socials. Modeled similarly to Letterboxd. </p>

<h2>Target Audience</h2>
<p>Podcast Listeners</p>

<h2>Application Pages/Structure</h2>
<ul>
  <li>Sign-up/Log-in page</li>
  <li>Main Dashboard (users can see new posts from their friends or podcasts they’re following)</li>
  <li>Profile Page (shows followers and following, their logged episodes/shows, created lists)</li>
  <li>Search Function (search for shows and episodes)</li>
  <li>Recommendation Feed</li>
  <li>User unique links for sharing</li>
  <li>Episode/podcast pages</li>
</ul>

<h2>Goals</h2>
<p>1. Have a reliable and accurate search function</p>
<p>2. Have a deep catalog of podcasts to pull from </p>
<p>3. Have a proper profile set-up</p>


<h2>Tools/Software</h2>
<ul>
  <li>API: <a href="https://podcastindex-org.github.io/docs-api/?ref=dr-pa&utm_source=public-apis-website&utm_medium=referral#overview--overview" target="_blank">Podcast Index</a></li>
  <li>Claude Pro</li>
  <li>Git</li>
  <li>Visual Studio Code</li>
</ul>
