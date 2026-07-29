# Documentation

## Database Design

### User Schema

| Field | Type | Required | Unique |
|--------|------|----------|--------|
| firstName | String | ✅ | ❌ |
| lastName | String | ✅ | ❌ |
| email | String | ✅ | ✅ |
| password | String (hashed) | ✅ | ❌ |
| profilePicture | String | ❌ | ❌ |
| loginOtp | Object | ❌ | ❌ |
| resetPasswordOtp | Object | ❌ | ❌ |
| fastestQuizTime | Number | ❌ | ❌ |
| passedQuizzesCount | Number | ❌ | ❌ |
| totalCorrectAnswers | Number | ❌ | ❌ |
role
-------------------------------------------->
#### loginOtp

| Field | Type |
|-------|------|
| otp | String |
| otpExpiresAt | Date |

##### resetPasswordOtp

| Field | Type |
|-------|------|
| otp | String |
| otpExpiresAt | Date |


### Diploma Schema

| Field | Type | Required | Unique |
|--------|------|----------|--------|
| name | String | ✅ | ✅ |
| description | String | ✅ | ✅ |
| quizPhotoUri | String | ✅ | ❌ |



### sectionsOfDiploma Schema 

| diplomaId | ObjectId |
| name | String |
| type | String |   ***framework,fundementals***

### Quiz Schema

| Field | Type | Required | Unique |
|--------|------|----------|--------|
| diplomaId | ObjectId | ✅ | ❌ |
| sectionsOfDiploma | ObjectId | ✅ | ❌ |
| title | String | ✅ | ❌ |
| duration | Number | ❌ | ❌ |
| totalQuestions | Number | ✅ | ❌ |
| instructions | Array<String> | ❌ | ❌ |
| questions | Array<Question> | ✅ | ❌ |
 type

#### Question Object

| Field | Type |
|-------|------|
| question | String |
| options | Array<String> |
| correctAnswer | String |


### User Quiz Submission Schema

| Field | Type | Required | Unique |
|--------|------|----------|--------|
| userId | ObjectId | ✅ | ❌ |
| quizId | ObjectId | ✅ | ❌ |
| answers | Array<String> | ✅ | ❌ |
| isPassed | Boolean | ✅ | ❌ |
| startedAt | Date | ✅ | ❌ |
| finishedAt | Date | ✅ | ❌ |