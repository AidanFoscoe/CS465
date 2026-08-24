# CS465
CS465 Full Stack with MEAN

Architecture:

Throughout this project, I worked with various types of frontend development. The Express part of the application is mainly used for the customer-facing side of the website. Express handles requests from the browser and sends the appropriate information back to the user. JavaScript is used to add functionality and make the website respond to different user actions. The Angular SPA is different because it uses components and TypeScript to manage the application. Instead of reloading the entire page whenever the user moves to a different section, Angular can update only the parts of the page that need to change.

The Angular SPA was useful for the administrative side because it allowed me to break the application into reusable components and connect it to the backend API. I was able to use components for things such as the navigation bar, trip listings, trip cards, login page, and trip forms. Having these separate components made the application easier to organize and manage instead of putting all of the functionality into one large page.

The backend uses a NoSQL MongoDB database because the information for the application works well with a document-based database. MongoDB stores information in a JSON-like format, which makes it a good fit for an application that uses JavaScript. It also made it easier to store and retrieve information about the trips and connect the database to the Node.js and Express backend. Mongoose also helped by allowing me to create models and work with the MongoDB data without having to use traditional SQL queries.

Functionality:

JSON and JavaScript are different because JavaScript is a programming language, while JSON is a way of formatting and transferring data. JSON was used in my project to help the frontend and backend communicate with each other. For example, when the Angular application requested the trip information, the backend could send the trip data back as JSON. Angular could then take that information and display it on the page.

JSON helped connect the different parts of the application together. The frontend could send a request to the API, the Express server could process the request and get the information from MongoDB, and then the server could send the results back to the frontend as JSON. This allowed the frontend, backend, and database to work together without being directly connected to each other.

During the project, I also had to refactor some of my code to make the application work better and keep it organized. One example was separating different parts of the application into Angular components and services instead of having everything in one place. I also used services for things like getting trip information and handling authentication. This made the code easier to manage and allowed me to reuse the same functionality when it was needed in different parts of the application.

Reusable UI components are helpful because they keep me from having to write the same code over and over again. For example, the trip card component can be used to display multiple trips without creating a separate piece of code for every trip. If I need to change something about how the trip cards work or look, I can make the change to the component and have it apply wherever that component is being used. This makes the application easier to update and maintain.

Testing:

Testing the full stack application required me to make sure that the different parts of the application were working correctly together. This included testing the frontend, backend, database, and API. API testing was important because I needed to make sure the different endpoints were returning the correct information and handling requests properly.

The HTTP methods tell the application what type of action needs to be performed. For example, a GET request can be used to retrieve trips, a POST request can be used to add a new trip, and other methods can be used to update or delete information. The endpoint tells the application which information or resource the request is trying to access. Testing these requests helped make sure the API was working correctly before connecting everything to the Angular application.

Security also made testing more difficult because certain parts of the application were only supposed to be available to logged-in users. The login system uses authentication to make sure that an unauthorized user cannot access the administrative features. After logging in, the user receives a token that can be used when making requests to protected endpoints. I had to make sure that the login process worked correctly and that protected areas could not be accessed without being authenticated.

Reflection:

This course helped me get a better understanding of how all the different parts of a full stack application work together. I had worked with programming and databases before, but this project gave me more experience actually connecting the frontend, backend, database, and API together to create one working application.

Throughout the project, I worked with Angular, TypeScript, JavaScript, Node.js, Express, MongoDB, APIs, and authentication. I became more comfortable working with Angular components and services and learned more about how a single-page application works. Adding the login and authentication features also helped me understand how security is used to protect parts of an application that should only be available to certain users.

One of the biggest things I learned was how to troubleshoot problems when something was not working correctly. There were several times when I had issues with the application, and I had to look through the code, check error messages, and figure out where the problem was coming from. This helped me become better at solving problems instead of just assuming the code was wrong.

I think the skills I learned in this course will help me with my career because I now have more experience with full stack web development. I understand better how the frontend, backend, database, and API communicate with each other. I also have more experience working with authentication, reusable components, and troubleshooting. These are skills that I can continue to use in future projects and that can help make me a stronger candidate for jobs in the computer science and technology field.

I also ran into some issues while testing where changes made in one part of the application did not immediately show up in another part. For example, I had issues with the login and logout status not updating on the page until the application was refreshed. Working through these problems helped me understand that testing a full stack application involves more than just checking if individual pieces work. The frontend, backend, API, database, and authentication all have to communicate correctly for the application to work the way it is supposed to.
