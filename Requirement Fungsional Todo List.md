# Todo List

## 1. Requirement Fungsional

- User dapat membuat task

- User dapat melihat seluruh task

- User dapat melihat detail dari task tertentu

- User dapat mengedit task

- User dapat mengubah status task

- User dapat menghapus task berdasarkan id

## 2. Entitas

### Tabel Task

| Name        | Type                                  | Nullable? | Default | Batasan                                           |
| ----------- | ------------------------------------- | --------- | ------- | ------------------------------------------------- |
| id          | varchar                               | -         |         |                                                   |
| title       | varchar                               | -         |         | 1. Minimal 3 karakter<br/>2. Maksimal 32 Karakter |
| description | text                                  | Ya        |         | 1. Maksimal 100 Karakter                          |
| status      | enum(PENDING, IN_PROGRESS, COMPLETED) | -         | PENDING |                                                   |
| priority    | enum(LOW, MEDIUM, HIGH)               | Ya        | MEDIUM  |                                                   |
| due_date    | timestamp                             | Ya        |         |                                                   |
| updated_at  | timestamp                             | -         | NOW     |                                                   |
| created_at  | timestamp                             | -         | NOW     |                                                   |

## 3. API Spec

### Create Task

#### Request:

- Method: POST

- Endpoint: `/api/tasks`

- Body:

```json
{
    "title": "string, not null, min:3, max:32",
    "description": "string, nullable",
    "status": "string enum:'PENDING, IN_PROGRESS, COMPLETED', nullable default 'PENDING'",
    "priority": "string enum:'LOW', 'MEDIUM', 'HIGH', nullable default 'MEDIUM'",
    "due_date": "string timestamp, nullable"
}
```

#### Response

1. Successs
   
   - Code: 201 (CREATED)
   
   ```json
   {
       "status": true,
       "data": {
           "id": "string, not null",
           "title": "string, not null, min:3, max:32",
           "description": "string, nullable",
           "status": "string enum:'PENDING, IN_PROGRESS, COMPLETED', not null",
           "priority": "string enum:'LOW', 'MEDIUM', 'HIGH', nullable",
           "due_date": "string timestamp, nullable",
           "updated_at": "string timestamp, not null",
           "created_at": "string timestamp, not null"
       }
   }
   ```

2. Error Field
   
   - Code: 400 (BAD REQUEST)
   
   ```json
   {
       "status": false,
       "errors": [
           {
               "field": "title",
               "message": "title must be filled"
           }
       ]
   }
   ```

### Get All Tasks

#### Request:

- Method: GET

- Endpoint: `/api/tasks`

#### Response:

1. Success
   
   - Code: 200 (SUCCESS)
   
   ```json
   {
       "status": true,
       "total": 1,
       "data": [
           {
               "id": "string, not null",
               "title": "string, not null, min:3, max:32",
               "description": "string, nullable",
               "status": "string enum:'PENDING, IN_PROGRESS, COMPLETED', not null",
               "priority": "string enum:'LOW', 'MEDIUM', 'HIGH', nullable",
               "due_date": "string timestamp, nullable",
               "updated_at": "string timestamp, not null",
               "created_at": "string timestamp, not null"
           }
       ]
   }
   ```

### Get Task By Id

#### Request:

- Method: GET

- Endpoint: `/api/tasks/:id`

#### Response

1. Sucess
   
   - Code: 200 (SUCCESS)

```json
{
  "status": true,
  "data": {
      "id": "string, not null",
      "title": "string, not null, min:3, max:32",
      "description": "string, nullable",
      "status": "string enum:'PENDING, IN_PROGRESS, COMPLETED', not null",
      "priority": "string enum:'LOW', 'MEDIUM', 'HIGH', nullable",
      "due_date": "string timestamp, nullable",
      "updated_at": "string timestamp, not null",
      "created_at": "string timestamp, not null"
    }
}
```

2. Id not found
   
   - Code: 404 (NOT FOUND)
     
     ```json
     {
       "status": false,
       "message": "Task with id :id not found"
     }
     ```

### Edit Task

#### Request:

- Method: PUT

- Endpoint: `/api/tasks/:id`

- Body:

```json
{
    "title": "string, nullable, min:3, max:32",
    "description": "string, nullable",
    "status": "string enum:'PENDING, IN_PROGRESS, COMPLETED', nullable",
    "priority": "string enum:'LOW', 'MEDIUM', 'HIGH', nullable",
    "due_date": "string timestamp, nullable"
}
```

#### Response:

1. Success
   
   - Code: 200
     
     ```json
     {
         "status": true,
         "data": {
             "id": "string, not null",
             "title": "string, not null, min:3, max:32",
             "description": "string, nullable",
             "status": "string enum:'PENDING, IN_PROGRESS, COMPLETED', not null",
             "priority": "string enum:'LOW', 'MEDIUM', 'HIGH', nullable",
             "due_date": "string timestamp, nullable",
             "updated_at": "string timestamp, not null",
             "created_at": "string timestamp, not null"
         }
     }
     ```

2. Error Field
   
   - Code: 400 (BAD REQUEST)
     
     ```json
     {
         "status": false,
         "errors": [
             {
                 "field": "title",
                 "message": "title must be filled"
             }
         ]
     }
     ```

3. Id not found
   
   - Code: 404 (NOT FOUND)
     
     ```json
     {
         "status": false,
         "message": "Task with id :id not found"
     }
     ```

### Update Status Task

#### Request:

- Method: PUT

- Endpoint: `/api/tasks/:id/status`

- Body:
  
  ```json
  {
      "status": "string enum:'PENDING, IN_PROGRESS, COMPLETED'| NOT NULL"
  }
  ```

#### Response:

1. Success
   
   - Code: 200 (SUCCESS)
     
     ```json
     {
         "status": true,
         "data": {
             "id": "string, not null",
             "title": "string, not null, min:3, max:32",
             "description": "string, nullable",
             "status": "string enum:'PENDING, IN_PROGRESS, COMPLETED', not null",
             "priority": "string enum:'LOW', 'MEDIUM', 'HIGH', nullable",
             "due_date": "string timestamp, nullable",
             "updated_at": "string timestamp, not null",
             "created_at": "string timestamp, not null"
         }
     }
     ```

2. Error Field
   
   - Code: 400 (BAD REQUEST)
     
     ```json
     {
         "status": false,
         "errors": [
             {
                 "field": "status",
                 "message": "status is required and must be one of: PENDING, IN_PROGRESS, COMPLETED"
             }
         ]
     }
     ```

3. Id Not Found
   
   - Code: 404 (NOT FOUND)
     
     ```json
     {
       "status": false,
       "message": "Task with id :id not found"
     }
     ```

### Delete Task by Id

#### Request:

- Method: DELETE

- Endpoint: `/api/tasks/:id`

#### Response:

1. Success
   
   - Code: 204 (NO CONTENT)

2. Id Not Found
   
   - Code: 404 (NOT FOUND)
     
     ```json
     {
       "status": false,
       "message": "Task with id :id not found"
     }
     ```

# 
