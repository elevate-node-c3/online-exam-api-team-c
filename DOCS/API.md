# Documentation

 ## API Documentation

  ### Authentication

   #### SignIn

- **Method:** POST
- **Endpoint:** `/auth/signin`
- **Description:** Authenticate a user and return an access token.

##### Request Body

```json
{
  "email": "hager@example.com",
  "password": "12345678"
}
```

##### Success Response

**Status:** `200 OK`

```json
{
  "message": "User logged in successfully",
  "accessToken": "jwt_token"
}
```

##### Error Responses

**400 Bad Request**

```json
{
  "message": "Validation failed",
  "errors": [
    "Email is required",
    "Password is required"
  ]
}
```

---

**401 Unauthorized**

```json
{
  "message": "Invalid email or password" 
}
```

---

**500 Internal Server Error**

```json
{
  "message": "Something went wrong"
}
```

   #### Register
   - **Method:** POST
   - **Endpoint:** `/auth/signup`
   - **Description:** Register a new user.
    ##### Request Body

```json
{
  "firstName": "Hager",
  "lastName": "Elewa",
  "email": "hager@example.com",
  "password": "12345678",
  "confirmPassword": "12345678"
}
```

##### Success Response

**Status:** `201 Created`
```json
{
  "message": "User registered successfully"
}
```

##### Error Responses

**400 Bad Request**

```json
{
  "message": "Validation failed",
  "errors": [
    "First name is required",
    "Email is required",
    "Email must be a valid email",
    "Password must be at least 8 characters"
  ]
}
```

---

**400 Bad Request**

```json
{
  "message": "Passwords do not match"
}
```

---

**409 Conflict**

```json
{
  "message": "Email already exists"
}
```

---

**500 Internal Server Error**

```json
{
  "message": "Something went wrong"
}
```

   


   #### Forgot Password

- **Method:** POST
- **Endpoint:** `/auth/forgot-password`
- **Description:** Generate a password reset OTP, store it in the database, and send it to the user's email..

##### Request Body

```json
{
  "email": "hager@example.com"
}
```

##### Success Response

**Status:** `200 OK`

```json
{
  "message": "OTP sent successfully to your email"
}
```

##### Error Responses

**400 Bad Request**

```json
{
  "message": "Validation failed",
  "errors": [
    "Email is required",
    "Invalid email format"
  ]
}
```

---

**404 Not Found**

```json
{
  "message": "User not found"
}
```

---

**500 Internal Server Error**

```json
{
  "message": "Something went wrong"
}
```



   
   #### Verify OTP

- **Method:** POST
- **Endpoint:** `/auth/verify-otp`
- **Description:** Verify the OTP sent to the user's email.

##### Request Body

```json
{
  "email": "hager@example.com",
  "passOtp": "123456"
}
```

##### Success Response

**Status:** `200 OK`

```json
{
  "message": "OTP verified successfully"
}
```

##### Error Responses

**400 Bad Request**

```json
{
  "message": "Validation failed"
}
```

---

**400 Bad Request**

```json
{
  "message": "Invalid or expired OTP"
}
```

---

**404 Not Found**

```json
{
  "message": "User not found"
}
```

---

**500 Internal Server Error**

```json
{
  "message": "Something went wrong"
}
```






##### Request Body

```json
{
  "email": "hager@example.com"
}
```

##### Success Response

**Status:** `200 OK`

```json
{
  "message": "OTP resent successfully"
}
```

##### Error Responses

**400 Bad Request**

```json
{
  "message": "Validation failed"
}
```

---

**404 Not Found**

```json
{
  "message": "User not found"
}
```

---

**500 Internal Server Error**

```json
{
  "message": "Something went wrong"
}
```

   #### Set a Password

- **Method:** PATCH
- **Endpoint:** `/auth/set-password`
- **Description:** Set a new password after successful OTP verification.

##### Request Body

```json
{
  "newPassword": "12345678",
  "confirmPassword": "12345678"
}
```

##### Success Response

**Status:** `200 OK`

```json
{
  "message": "Password updated successfully"
}
```

##### Error Responses

**400 Bad Request**

```json
{
  "message": "Validation failed"
}
```

---

**400 Bad Request**

```json
{
  "message": "Passwords do not match"
}
```

---

**500 Internal Server Error**

```json
{
  "message": "Something went wrong"
}
```



  ### Quizes Api

#### View All Quizzes

- **Method:** GET
- **Endpoint:** `/quizzes`
- **Description:** Retrieve all available quizzes with their associated diploma information.

##### Success Response

**Status:** `200 OK`

```json
[
  {
    "_id": "64ab123",
    "title": "Node.js Basics",
    "description": "Introduction to Node.js fundamentals.",
    "quizPhotoUri": "https://example.com/images/nodejs.png",
    "diplomaId": "65cd456"
  },
  {
    "_id": "64ab124",
    "title": "NestJS Fundamentals",
    "description": "Learn the basics of NestJS.",
    "quizPhotoUri": "https://example.com/images/nestjs.png",
    "diplomaId": "65cd456"

  }
]
```

##### Error Responses

**404 Not Found**

```json
{
  "message": "No quizzes found"
}
```

---

**404 Not Found**

```json
{
  "message": "Diploma not found"
}
```

---

**500 Internal Server Error**

```json
{
  "message": "Something went wrong"
}
```




#### Start Quiz

- **Method:** POST
- **Endpoint:** `/quizzes/start/:diplomaId`
- **Description:** Start a quiz, save the user's start time, and return the quiz details.

##### Request Body

```json
{
  "title": "Backend Diploma"
}
```

##### Success Response

**Status:** `200 OK`

```json
{
  "message": "Quiz started successfully",
  "quiz": {
    "title": "Node.js Basics",
    "duration": 20,
    "totalQuestions": 15,
    "instructions": [
      "Read each question carefully.",
      "Select only one answer for each question.",
      "All questions are required.",
      "The quiz will be submitted automatically when the time ends."
    ],
    "questions": [
      {
        "question": "What is Node.js?",
        "options": [
          "Runtime Environment",
          "Framework",
          "Database",
          "Programming Language"
        ]
      }
    ]
  }
}
```

##### Error Responses

**404 Not Found**

```json
{
  "message": "Quiz not found"
}
```

---

**409 Conflict**

```json
{
  "message": "Quiz already started"
}
```

---

**500 Internal Server Error**

```json
{
  "message": "Something went wrong"
}
```

#### Submit Quiz

- **Method:** POST
- **Endpoint:** `/quizzes/submit/:quizId`
- **Description:** Submit the user's answers, calculate the quiz result, determine whether the user passed, save the submission, and return the quiz statistics.

##### Request Body

```json
{
  "answers": [
    "Runtime Environment",
    "Express.js",
    "MongoDB",
    "JWT"
  ]
}
```

##### Success Response

**Status:** `200 OK`

```json
{
  "message": "Quiz submitted successfully",
  "correctAnswers": 18,
  "wrongAnswers": 2,
  "scorePercentage": 90,
  "isPassed": true,
  "finishedAt": "2026-07-25T15:45:30.000Z"
}
```

##### Error Responses

**400 Bad Request**

```json
{
  "message": "Validation failed"
}
```

---

**404 Not Found**

```json
{
  "message": "Quiz not found"
}
```

---

**409 Conflict**

```json
{
  "message": "Quiz has already been submitted"
}
```

---

**500 Internal Server Error**

```json
{
  "message": "Something went wrong"
}
```

#### Select Diploma

- **Method:** GET
- **Endpoint:** `/diplomas/{diplomaName}`
- **Description:** Retrieve all quizzes for the selected diploma grouped by type.

##### Success Response

**Status:** `200 OK`

```json
{
  "diplomaName": "Front-End",
  "quizzes": [
    {
      "quizId": "1",
      "title": "HTML",
      "type": "fundamental",
      "quizPhotoUri": "https://example.com/html.png",
      "totalQuestions": 20,
      "questionDuration": 45
    },
    {
      "quizId": "2",
      "title": "CSS",
      "type": "fundamental",
      "quizPhotoUri": "https://example.com/css.png",
      "totalQuestions": 20,
      "questionDuration": 45
    },
    {
      "quizId": "3",
      "title": "Angular",
      "type": "framework",
      "quizPhotoUri": "https://example.com/angular.png",
      "totalQuestions": 20,
      "questionDuration": 45
    }
  ]
}
```

##### Error Responses

**404 Not Found**

```json
{
  "message": "Diploma not found"
}
```

---

**404 Not Found**

```json
{
  "message": "No quizzes found for this diploma"
}
```

---

**500 Internal Server Error**

```json
{
  "message": "Something went wrong"
}
```


#### Quiz History

- **Method:** GET
- **Endpoint:** `/quiz-history/{diplomaName}`
- **Description:** Retrieve the user's completed quizzes for the selected diploma.

##### Success Response

**Status:** `200 OK`

```json
{
  "diplomaName": "Front-End",
  "quizzes": [
    {
      "quizId": "1",
      "title": "HTML",
      "type": "fundamental",
      "quizPhotoUri": "https://example.com/html.png",
      "totalQuestions": 20,
      "correctAnswers": 18,
      "examDuration": 15,
      "timeTaken": 12
    },
    {
      "quizId": "2",
      "title": "CSS",
      "type": "fundamental",
      "quizPhotoUri": "https://example.com/css.png",
      "totalQuestions": 20,
      "correctAnswers": 19,
      "examDuration": 15,
      "timeTaken": 14
    },
    {
      "quizId": "3",
      "title": "Angular",
      "type": "framework",
      "quizPhotoUri": "https://example.com/angular.png",
      "totalQuestions": 20,
      "correctAnswers": 17,
      "examDuration": 15,
      "timeTaken": 10
    }
  ]
}
```

##### Error Responses

**404 Not Found**

```json
{
  "message": "No quiz history found"
}
```

---

**500 Internal Server Error**

```json
{
  "message": "Something went wrong"
}
```

#### Logout

- **Method:** POST
- **Endpoint:** `/auth/logout`
- **Description:** Log out the authenticated user by invalidating the current session or token.

##### Headers

```http
Authorization: Bearer <access_token>
```

##### Success Response

**Status:** `200 OK`

```json
{
  "message": "Logged out successfully"
}
```

##### Error Responses

**401 Unauthorized**

```json
{
  "message": "Unauthorized"
}
```

---

**401 Unauthorized**

```json
{
  "message": "Invalid or expired token"
}
```

---

**500 Internal Server Error**

```json
{
  "message": "Something went wrong"
}
```


#### User Profile

- **Method:** GET
- **Endpoint:** `/users/profile`
- **Description:** Retrieve the authenticated user's profile and quiz statistics.

##### Headers

```http
Authorization: Bearer <access_token>
```

##### Success Response

**Status:** `200 OK`

```json
{
  "fullName": "Hager Elewa",
  "profilePicture": "https://example.com/profile.jpg",
  "passedQuizzesCount": 12,
  "totalCorrectAnswers": 215,
  "fastestQuizTime": 8,
  "progressPercentage": 60
}
```

##### Error Responses

**401 Unauthorized**

```json
{
  "message": "Unauthorized"
}
```

---

**404 Not Found**

```json
{
  "message": "User not found"
}
```

---

**500 Internal Server Error**

```json
{
  "message": "Something went wrong"
}
```

#### Answer Quiz

- **Method:** GET
- **Endpoint:** `/quizzes/:quizId/review`
- **Description:** Retrieve the quiz questions along with the user's answers and the correct answers.

##### Success Response

**Status:** `200 OK`

```json
{
  "quizTitle": "HTML Quiz",
  "questions": [
    {
      "question": "What does HTML stand for?",
      "options": [
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Hyper Transfer Markup Language",
        "Home Tool Markup Language"
      ],
      "userAnswer": "High Text Machine Language",
      "correctAnswer": "Hyper Text Markup Language",
      "isCorrect": false
    },
    {
      "question": "Which tag creates a paragraph?",
      "options": [
        "<p>",
        "<div>",
        "<span>",
        "<h1>"
      ],
      "userAnswer": "<p>",
      "correctAnswer": "<p>",
      "isCorrect": true
    }
  ]
}
```

##### Error Responses

**404 Not Found**

```json
{
  "message": "Quiz not found"
}
```

---

**404 Not Found**

```json
{
  "message": "Quiz submission not found"
}
```

---

**500 Internal Server Error**

```json
{
  "message": "Something went wrong"
}
```


######## Select Diploma

- **Method:** GET
- **Endpoint:** `/diplomas/{diplomaName}`
- **Description:** Retrieve all quizzes for the selected diploma grouped by type.

##### Success Response

**Status:** `200 OK`

```json
{
  "diplomaName": "Front-End",
  "quizzes": [
    {
      "quizId": "1",
      "title": "HTML",
      "type": "fundamental",
      "quizPhotoUri": "https://example.com/html.png",
      "totalQuestions": 20,
      "questionDuration": 45
    },
    {
      "quizId": "2",
      "title": "CSS",
      "type": "fundamental",
      "quizPhotoUri": "https://example.com/css.png",
      "totalQuestions": 20,
      "questionDuration": 45
    },
    {
      "quizId": "3",
      "title": "Angular",
      "type": "framework",
      "quizPhotoUri": "https://example.com/angular.png",
      "totalQuestions": 20,
      "questionDuration": 45
    }
  ]
}
```

##### Error Responses

**404 Not Found**

```json
{
  "message": "Diploma not found"
}
```

---

**404 Not Found**

```json
{
  "message": "No quizzes found for this diploma"
}
```

---

**500 Internal Server Error**

```json
{
  "message": "Something went wrong"
}
```


  ### Admin

#### Add Diploma

- **Method:** POST
- **Endpoint:** `/admin/diplomas`
- **Description:** Create a new diploma.

##### Headers

```http
Authorization: Bearer <admin_token>
```

##### Request Body

```json
{
  "name": "Front-End Diploma",
  "photoUri": "https://example.com/frontend.png",
  "description": "Learn Front-End Development from basics to frameworks."
}
```

##### Success Response

**Status:** `201 Created`

```json
{
  "message": "Diploma created successfully"
}
```

##### Error Responses

**400 Bad Request**

```json
{
  "message": "Validation failed"
}
```

---

**409 Conflict**

```json
{
  "message": "Diploma already exists"
}
```

---

**401 Unauthorized**

```json
{
  "message": "Unauthorized"
}
```

---

**500 Internal Server Error**

```json
{
  "message": "Something went wrong"
}
```



#### Add Quiz

- **Method:** POST
- **Endpoint:** `/admin/quizzes`
- **Description:** Create a new quiz.

##### Headers

```http
Authorization: Bearer <admin_token>
```

##### Request Body

```json
{
  "diplomaId": "64b1...",
  "sectionId": "65a2...",
  "frameworkId": "66c3...",
  "title": "Angular Quiz",
  "quizPhotoUri": "https://example.com/angular.png",
  "duration": 15,
  "totalQuestions": 20,
  "instructions": [
    "Answer all questions.",
    "Each question has a time limit."
  ]
}
```

> **Note:** `frameworkId` is optional for fundamental quizzes.

##### Success Response

**Status:** `201 Created`

```json
{
  "message": "Quiz created successfully"
}
```

##### Error Responses

**400 Bad Request**

```json
{
  "message": "Validation failed"
}
```

---

**404 Not Found**

```json
{
  "message": "Diploma or section not found"
}
```

---

**409 Conflict**

```json
{
  "message": "Quiz already exists"
}
```

---

**401 Unauthorized**

```json
{
  "message": "Unauthorized"
}
```

---

**500 Internal Server Error**

```json
{
  "message": "Something went wrong"
}
```

#### Add Questions

- **Method:** POST
- **Endpoint:** `/admin/quizzes/{quizId}/questions`
- **Description:** Add questions to a quiz.

##### Headers

```http
Authorization: Bearer <admin_token>
```

##### Request Body

```json
{
  "questions": [
    {
      "type": "radio",
      "question": "What is HTML?",
      "options": [
        "Markup Language",
        "Programming Language",
        "Database",
        "Framework"
      ],
      "correctAnswers": [
        "Markup Language"
      ]
    },
    {
      "type": "checkbox",
      "question": "Which of the following are JavaScript frameworks?",
      "options": [
        "React",
        "Angular",
        "MongoDB",
        "Vue"
      ],
      "correctAnswers": [
        "React",
        "Angular",
        "Vue"
      ]
    }
  ]
}
```

##### Success Response

**Status:** `201 Created`

```json
{
  "message": "Questions added successfully"
}
```

##### Error Responses

**400 Bad Request**

```json
{
  "message": "Validation failed"
}
```

---

**404 Not Found**

```json
{
  "message": "Quiz not found"
}
```

---

**401 Unauthorized**

```json
{
  "message": "Unauthorized"
}
```

---

**500 Internal Server Error**

```json
{
  "message": "Something went wrong"
}
```