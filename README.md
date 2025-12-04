Getting The Environment Ready :-

1- start mongoDB/PostgreSQL local servers

2- make sure the ports and PostgreSQL password in the .env are correct to your environment

3- make sure you do not have any old databases in mongodb or PostgreSQL with the name tasksphere

4- create a new empty database in PostgreSQL name it "tasksphere"

5- open the project folder using VSC and run "npm i" then "npm start"

that should start the backend server on port 5000 and create the mongodb database "tasksphere" with collections and creates PostgreSQL tables

6- to test the requests open postman and import the "TaskSphere.postman_collection.json" file
that should contain all the available api requests in the project

API Requests :-
1- projectRoutes > createProject [api/projects/] [POST]
creates a project with a unique required title, description, deadline and assigned team members
example
{
"title": "TaskSphere",
"description": "Modular Task & Project Management Backend API",
"deadline": "2025-11-28",
"teamMembers": []
}
if the there is a project with the same title exist it respond back with
{
"message": "A project with this title already exists"
}
if the deadline is a past date it respond back with
{
"message": "Deadline cannot be in the past"
}
2- projectRoutes > getAllProjects
returns an array with all the created projects
if no project was created it respond back with
{
"message": "No projects found"
}

projectRoutes > getProject
projectRoutes > updateProject
projectRoutes > deleteProject

teamRoutes > createMember
teamRoutes > getMembers
teamRoutes > getMember
teamRoutes > updateMember
teamRoutes > deleteMember

taskRoutes > createTask
taskRoutes > getTasks
taskRoutes > getTask
taskRoutes > updateTask
taskRoutes > deleteTask

generateTaskReport

status
