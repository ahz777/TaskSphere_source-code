**Run this file in the preview mode**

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

**createProject [POST] [api/projects/]**  
![alt text](images/image-1.png)

the response  
![alt text](images/image-9.png)

empty title  
![alt text](images/image-3.png)

past deadline  
![alt text](images/image-5.png)

project with this title already exists  
![alt text](images/image-6.png)

using an id for a not existed team member  
![alt text](images/image-7.png)

**getAllProjects [GET] [api/projects/]**  
![alt text](images/image-14.png)

the response  
![alt text](images/image-2.png)

in case we did't create a project yet  
![alt text](images/image.png)

**getProject [GET] [api/projects/p:id]**  
![alt text](images/image-10.png)

response  
![alt text](images/image-11.png)

**updateProject [PATCH] [api/projects/p:id]**  
![alt text](images/image-18.png)

response  
![alt text](images/image-19.png)

**deleteProject [DELETE] [api/projects/p:id]**  
![alt text](images/image-21.png)

response  
![alt text](images/image-22.png)

**createMember [POST] [api/team/]**  
![alt text](images/image-23.png)

the response  
![alt text](images/image-24.png)

missing name or role  
![alt text](images/image-25.png)

**getMembers [GET] [api/team/]**  
![alt text](images/image-26.png)

the response  
![alt text](images/image-29.png)

**getMember [GET] [api/team/m:id]**  
![alt text](images/image-30.png)

the response  
![alt text](images/image-31.png)

**updateMember [PATCH] [api/team/m:id]**  
![alt text](images/image-32.png)

the response  
![alt text](images/image-33.png)

**deleteMember [DELETE] [api/team/]**  
![alt text](images/image-27.png)

the response  
![alt text](images/image-28.png)

**createTask [POST] [api/tasks/]**  
![alt text](images/image-44.png)

response  
![alt text](images/image-43.png)

when project or assigned team member are missing  
![alt text](images/image-37.png)

past due date  
![alt text](images/image-38.png)

when using wrong status value  
![alt text](images/image-39.png)

when using not existed id for member  
![alt text](images/image-40.png)

when using not existed id for project  
![alt text](images/image-41.png)

when title is missing  
![alt text](images/image-42.png)

**getTasks [GET] [api/tasks/]**  
![alt text](images/image-34.png)

response  
![alt text](images/image-46.png)

when no tasks created yet  
![alt text](images/image-35.png)

**getTask [GET] [api/tasks/t:id]**  
![alt text](images/image-47.png)

response  
![alt text](images/image-48.png)

when no tasks found for the used id  
![alt text](images/image-45.png)

**updateTask [PATCH] [api/tasks/t:id]**  
![alt text](images/image-49.png)

response  
![alt text](images/image-50.png)

**deleteTask [DELETE] [api/tasks/t:id]**  
![alt text](images/image-51.png)

response  
![alt text](images/image-52.png)

**generateTaskReport [GET] [api/reports/tasks]**  
![alt text](images/image-53.png)

response  
![alt text](images/image-54.png)

**status [GET] [/status]**  
![alt text](images/image-55.png)

response  
![alt text](images/image-56.png)

in browser  
![alt text](images/image-57.png)

**Common Error Msgs**

invalid format  
![alt text](images/image-4.png)

using not existed id (project for example)  
![alt text](images/image-12.png)

using invalid id  
![alt text](images/image-13.png)
