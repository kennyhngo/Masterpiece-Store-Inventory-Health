# Process & Testing

The estimated sequence took developing this project:

1. Frst I read the spec and understood what was needed to built from a business standpoint. This helps me build motivation to why I am spending time towards this project.
2. Then I planned out the order in which I was going to complete the project, which was database, prisma ORM and data modeling, Node.js backend API and testing, then finally React frontend.
3. Creating tbe database was as simple as installing PostgreSQL on my device.
4. Then I created a backend subdirectory and started working on Prisma. I had a rough sketch on how I wanted the data model to be structured on paper. Most of the work was getting the correct dependencies and types set up correctly for TypeScript, and configuring the setting files like package.json, prisma.config.ts.
5. After I confirmed the data has been seeded and loaded, I began working on the backend API endpoints. I first installed and setup a simple Express app and made sure I could connect to it.
6. Once the Express app can run, I worked on the first API endpoint, which was the inventory status and count. For testing, I created some unit tests, and also manually tested the endpoint with Postman.
7. After inventory, I implemented a product trend API endpoint. Similarly, I created test cases and manually tested with Postman.
8. Then I implemented the store replenishment suggestion route. Similarly, I created test cases and manually tested it with Postman.
9. By this time, the backend has been completed and I move onto implementing the frontend. I create a frontend subdirector and install React. After being able to open the React test environment, I create a component that displays the health of the backend by calling the /health endpoint.
10. Then I work on the inventory view and product view and integrating it into the frontend, this includes displaying inventory status and product trends.
11. Finally, I touched up on some edge cases and minor details.
12. After realizing there wasn't a way to access the store daily submit API endpoint from the frontend, I quickly implemented that feature.