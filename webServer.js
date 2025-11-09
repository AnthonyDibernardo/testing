'use strict';

/*
 * A simple Node.js program for exporting the current working directory via a webserver listing
 * on a hard code (see portno below) port. To start the webserver run the command:
 *    node webServer.js
 *
 * Note that anyone able to connect to localhost:3001 will be able to fetch any file accessible
 * to the current user in the current directory or any of its children.
 */

/* jshint node: true */

var express = require('express');

var mongoose = require('mongoose');
var async = require('async');
var path = require('path');

var User = require('./schema/user.js');
var Photo = require('./schema/photo.js');
var SchemaInfo = require('./schema/schemaInfo.js');

var portno = 3000;   // Port number to use

var app = express();

// var models = require('./modelData/photoApp.js').models;

// We have the express static module (http://expressjs.com/en/starter/static-files.html) do all
// the work for us.
app.use(express.static(__dirname));

mongoose.connect('mongodb://127.0.0.1/cs142project6', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}); 

mongoose.connection.on('error', console.error.bind(console, 'connection error:')); 
mongoose.connection.once('open', function () {
  console.log('Connected to MongoDB successfully'); 
});

app.get('/', function (request, response) {
  response.send('Simple web server of files from ' + __dirname);
});

app.get('/test/:p1', function (request, response) {
  // Express parses the ":p1" from the URL and returns it in the request.params objects.
  var param = request.params.p1;
  console.log('/test called with param1 = ', param);
  if (param !== "info") {
    console.error("Nothing to be done for param: ", param);
    response.status(400).json({ error: 'Not found' });
    return;
  }
  
  //var info = models.schemaInfo();

  SchemaInfo.find({}, function (err, info) {
    if (err) {
      response.status(500).send(JSON.stringify(err));
      return;
    }
  
  // Query didn't return an error but didn't find the SchemaInfo object - This
  // is also an internal error return.
  if (info.length === 0) {
    response.status(500).json({ error: 'Missing SchemaInfo' });
    return;
  }
<<<<<<< HEAD
  response.status(200).json(info);
=======
  response.status(200).send(JSON.stringify(info[0]));
  });
>>>>>>> origin/fix/fetchmodel-error-handling
});

/*
 * URL /user/list - Return all the User object.
 */
app.get('/user/list', function (request, response) {
<<<<<<< HEAD
  response.status(200).json(models.userListModel());
  return;
=======
  User.find({}, '_id first_name last_name', function (err, users) {
    if (err) {
      response.status(500).send(JSON.stringify(err));
      return;
    }
    response.status(200).send(JSON.stringify(users));
  });
>>>>>>> origin/fix/fetchmodel-error-handling
});


/*
 * URL /user/:id - Return the information for User (id)
 */
app.get('/user/:id', function (request, response) {
<<<<<<< HEAD
  var id = request.params.id;
  var user = models.userModel(id);
  if (user === null) {
    console.log('User with _id:' + id + ' not found.');
    response.status(400).json({ error: 'Not found' });
    return;
  }
  response.status(200).json(user);
  return;
=======
  const id = request.params.id;

  User.findOne({ _id: id }, function (err, user) {
    if (err || !user) {
      response.status(400).send(JSON.stringify(err || 'User not found'));
      return;
    }
    response.status(200).send(JSON.stringify(user));
  });
>>>>>>> origin/fix/fetchmodel-error-handling
});

/*
 * URL /photosOfUser/:id - Return the Photos for User (id)
 */
app.get('/photosOfUser/:id', function (request, response) {
<<<<<<< HEAD
  var id = request.params.id;
  var photos = models.photoOfUserModel(id);
  if (photos.length === 0) {
    console.log('Photos for user with _id:' + id + ' not found.');
    response.status(400).json({ error: 'Not found' });
    return;
  }
  response.status(200).json(photos);
=======
  const id = request.params.id;

  Photo.find({ user_id: id })
    .populate('comments.user_id', '_id first_name last_name')
    .exec(function (err, photos) {
      if (err) {
        response.status(400).send(JSON.stringify(err));
        return;
      }
      response.status(200).send(JSON.stringify(photos));
    });
>>>>>>> origin/fix/fetchmodel-error-handling
});

/*
 * Handles React Router deep links and refresh persistence
 */
app.get('*', (req, res) => {
  console.log('Serving index.html for path:', req.url);
  res.sendFile(path.join(__dirname, 'index.html'));
});



var server = app.listen(portno, function () {
  var port = server.address().port;
  console.log('Listening at http://localhost:' + port + ' exporting the directory ' + __dirname);
});