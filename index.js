require('dotenv').config();

const express = require('express');
const app = express();
const cors = require('cors');
const db = require('./config/db');
const taskRouter = require('./router/task-router');
const userRouter = require('./router/user-router');
const logger = require('./middlewares/logs');
const serverError = require('./middlewares/server-error');
const notFound = require('./middlewares/not-found');
const autorization = require('./middlewares/authorization');

db();

app.use(express.json());
app.use(cors());
app.use(logger);
app.use(express.static('public'));

// Routes Not Protected
app.use('/users', userRouter);

app.use(autorization);

// Routes Protected
app.use('/tasks', taskRouter);

app.use(serverError);   // Error 500
app.use(notFound);      // Error 404

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});