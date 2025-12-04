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

/------------------------/ projectRoutes /------------------------/

1- createProject [api/projects/] [POST]

creates a project with a
title > string - unique - required
description > string
deadline > string - future date
teamMembers > array of teamMember id/s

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

sending an empty project title gets response
{
"message": "Project title is required"
}

if the deadline is a past date it respond back with
{
"message": "Deadline cannot be in the past"
}

/-----------------------------------------------------/

2- getAllProjects [api/projects] [GET]

returns an array with all the created projects

if no project was created it respond back with
{
"message": "No projects found"
}

/-----------------------------------------------------/

3- getProject [api/projects/p:id] [GET]

respond back with an object that contain the project information with the used p:id

when using un existed project id in respond back with
{
"message": "Project not found"
}

/-----------------------------------------------------/

4- updateProject [api/projects/p:id] [PATCH]

follows the same rules as createProject for the entered data

respond back with an object that contain the updated project information with the used p:id

when using un existed project id in respond back with
{
"message": "Project not found"
}

/-----------------------------------------------------/

5- deleteProject [api/projects/pid] [DELETE]

respond back with
{
"message": "Project deleted successfully",
"id": "p:id"
}

when using un non existed project id in respond back with
{
"message": "Project not found"
}

/------------------------/ teamRoutes /------------------------/

6- createMember [api/team] [POST]

creates a member with a
name > string - required
role > string - required

sending an empty name or role gets the response
{
"message": "Name and role are required"
}

sending less than 2 characters gets the response
{
"message": "Name/Role must be at least 2 characters"
}

/-----------------------------------------------------/

7- getMembers [api/team] [GET]

returns an array with all the members

if no member was created it respond back with
{
"message": "No team members found"
}

/-----------------------------------------------------/

8- getMember [api/team/m:id] [GET]

respond back with an object that contain the member information with the used m:id

when using un non existed member id in respond back with
{
"message": "Team Member not found"
}

/-----------------------------------------------------/

9- updateMember [api/team/m:id] [PATCH]

respond back with an object that contain the updated member information with the used m:id

when using un non existed member id in respond back with
{
"message": "Team Member not found"
}

/-----------------------------------------------------/

10- deleteMember [api/team/m:id] [DELETE]
respond back with
{
"message": "Member deleted successfully",
"id": "m:id"
}

when using un existed member id in respond back with
{
"message": "Team member not found"
}

/------------------------/ taskRoutes /------------------------/

11- createTask

/-----------------------------------------------------/
12- getTasks
/-----------------------------------------------------/
13- getTask
/-----------------------------------------------------/
14- updateTask
/-----------------------------------------------------/
15- deleteTask
/-----------------------------------------------------/

16- generateTaskReport
/-----------------------------------------------------/

17- status
/-----------------------------------------------------/
when sending any incorrect data formate it respond back with
{
"message": "Invalid JSON payload",
"details": {
"details": "Request body contains malformed JSON. Fix formatting and try again."
}
}

when using invalid mongo id format in a request it respond with
{
"message": "Invalid ID format"
}
