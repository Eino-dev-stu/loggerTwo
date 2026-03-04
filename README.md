# 1. Clone the repository

git clone https://github.com/Eino-dev-stu/loggerTwo
cd loggerTwo

# 2. Install dependencies

npm install

# 3. Start the server

npm start

## Run tests option: run mocha, chai test

npm test

## 4. extra: try these endpoints

### Increase counter (should return increasing numbers each time)

GET http://localhost:3000/counter-increase

### Call it again – count should be +1

GET http://localhost:3000/counter-increase

### Reset counter (should return 0)

GET http://localhost:3000/counter-reset

### Get counter value (should return 0 after reset)

GET http://localhost:3000/counter-read

# Versions

winston: 3.11.0
nodeJS: 22.14.0
express: 5.2.1

# devDependecies

chai: 6.2.2
mocha: 11.7.5
supertest: 7.2.2
