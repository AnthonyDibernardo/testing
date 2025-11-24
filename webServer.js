/**
 * This builds on the webServer of previous projects in that it exports the
 * current directory via webserver listing on a hard code (see portno below)
 * port. It also establishes a connection to the MongoDB named 'project6'.
 *
 * To start the webserver run the command:
 *    node webServer.js
 *
 * Note that anyone able to connect to localhost:portNo will be able to fetch
 * any file accessible to the current user in the current directory or any of
 * its children.
 *
 * This webServer exports the following URLs:
 * /            - Returns a text status message. Good for testing web server
 *                running.
 * /test        - Returns the SchemaInfo object of the database in JSON format.
 *                This is good for testing connectivity with MongoDB.
 * /test/info   - Same as /test.
 * /test/counts - Returns the population counts of the cs collections in the
 *                database. Format is a JSON object with properties being the
 *                collection name and the values being the counts.
 *
 * The following URLs need to be changed to fetch there reply values from the
 * database:
 * /user/list         - Returns an array containing all the User objects from
 *                      the database (JSON format).
 * /user/:id          - Returns the User object with the _id of id (JSON
 *                      format).
 * /photosOfUser/:id  - Returns an array with all the photos of the User (id).
 *                      Each photo should have all the Comments on the Photo
 *                      (JSON format).
 */
const session = require("express-session");
const bodyParser = require("body-parser");
const multer = require("multer");
const express = require("express");
const mongoose = require("mongoose");
mongoose.Promise = require("bluebird");

const async = require("async");

var path = require('path');

// Load the Mongoose schema for User, Photo, and SchemaInfo
var User = require('./schema/user.js');
var Photo = require('./schema/photo.js');
var SchemaInfo = require('./schema/schemaInfo.js');

var portno = 3000;   // Port number to use
const app = express();

app.use(session({secret: "secretKey", resave: false, saveUninitialized: false}));
app.use(bodyParser.json());

// Simple middleware to require login via session
function requireLogin(request, response, next) {
  if (!request.session || !(request.session.user_id || request.session.user)) {
    response.status(401).json({ error: 'Unauthorized: must be logged in' });
    return;
  }
  next();
}

/**
 * Admin login - expects { login_name, password }
 * On success sets req.session.user_id and returns the user _id
 */
app.post('/admin/login', function (request, response) {
  // Accept only { login_name } in the body per spec
  const login_name = request.body && request.body.login_name;
  if (!login_name) {
    response.status(400).json({ error: 'Missing login_name' });
    return;
  }

  // Find user by login_name
  User.findOne({ login_name: login_name }).exec(function (err, user) {
    if (err) {
      response.status(500).json({ error: err });
      return;
    }
    if (!user) {
      // Per acceptance criteria, invalid login_name -> HTTP 400
      response.status(400).json({ error: 'User not found' });
      return;
    }

    // Store authenticated user's info in the session (but avoid storing password)
    request.session.user_id = user._id;
    request.session.user = {
      _id: user._id,
      login_name: user.login_name,
      first_name: user.first_name,
      last_name: user.last_name
    };

    response.status(200).json({ _id: user._id });
  });
});

app.post('/admin/logout', function (request, response) {
  // If no user currently logged in, return 400 per acceptance
  if (!request.session || !(request.session.user_id || request.session.user)) {
    response.status(400).json({ error: 'No user is currently logged in' });
    return;
  }

  // Destroy the session to clear authenticated state
  request.session.destroy(function (err) {
    if (err) {
      response.status(500).json({ error: err });
      return;
    }
    response.status(200).json({ result: 'OK' });
  });
});

// XXX - Your submission should work without this line. Comment out or delete
// this line for tests and before submission!
// const models = require("./modelData/photoApp.js").models;
mongoose.set("strictQuery", false);
mongoose.connect("mongodb://127.0.0.1/project6", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// We have the express static module
// (http://expressjs.com/en/starter/static-files.html) do all the work for us.
app.use(express.static(__dirname));

mongoose.connection.on('error', console.error.bind(console, 'connection error:')); 
mongoose.connection.once('open', function () {
  console.log('Connected to MongoDB successfully'); 
});

app.get('/', function (request, response) {
  response.send('Simple web server of files from ' + __dirname);
});

app.get('/test/:p1', requireLogin, function (request, response) {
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
  response.status(200).send(JSON.stringify(info[0]));
  });
});

/*
 * URL /user/list - Return all the User object. Requires session login.
 */
app.get('/user/list', requireLogin, function (request, response) {
  User.find({}, '_id first_name last_name', function (err, users) {
    if (err) {
      response.status(500).send(JSON.stringify(err));
      return;
    }
    response.status(200).send(JSON.stringify(users));
  });
});


/*
 * URL /user/:id - Return the information for User (id)
 */
app.get('/user/:id', requireLogin, function (request, response) {
  const id = request.params.id;

  User.findOne({ _id: mongoose.Types.ObjectId(id) }, "first_name last_name location description occupation")
        .exec(function (err, user) {
        if (err || !user) {
          response.status(400).send(JSON.stringify(err || 'User not found'));
          return;
        }
        response.status(200).send(JSON.stringify(user));
        });
});
    /*
    * URL /photosOfUser/:id - Return the Photos for User (id)
    */
app.get('/photosOfUser/:id', requireLogin, function (request, response) {
    const id = request.params.id;

    Photo.find({ user_id: mongoose.Types.ObjectId(id) }, 'user_id file_name date_time comments')
        .populate({
            path: 'comments.user_id',            
            model: 'User',                       
            select: 'first_name last_name -_id' 
         })
        .exec(function (err, photos) {
            User.findOne({ _id: mongoose.Types.ObjectId(id) }, "first_name")
                .exec(function (userErr, user) {
                if (userErr || !user) {
                    response.status(400).send(JSON.stringify(userErr || 'User not found'));
                    return;
                }
                if (err) {
                    response.status(400).send(JSON.stringify(err));
                    return;
                }
                const updatedPhotos = photos.map(photo => {
                const newPhoto = photo.toObject(); // convert to plain JS object
                newPhoto.comments = newPhoto.comments.map(c => ({
                    ...c,
                    user: c.user_id,   // copy populated user data
                    user_id: undefined // remove old reference
                    }));
                return newPhoto;
                });
                response.status(200).send(JSON.stringify(updatedPhotos));
            });
        });
});

/* POST /commentsOfPhoto/:photo_id - add a comment to a photo (session required)
 * body: { comment: 'text' }
 */
app.post('/commentsOfPhoto/:photo_id', requireLogin, function (request, response) {
  const photoId = request.params.photo_id;
  const commentText = request.body && request.body.comment;
  if (!commentText || String(commentText).trim().length === 0) {
    response.status(400).json({ error: 'Comment must not be empty' });
    return;
  }

  const userId = request.session.user_id;
  let userObjectId;
  try {
    userObjectId = mongoose.Types.ObjectId(userId);
  } catch (e) {
    response.status(400).json({ error: 'Invalid user id' });
    return;
  }

  User.findOne({ _id: userObjectId }, '_id first_name last_name', function (userErr, user) {
    if (userErr || !user) {
      response.status(400).json({ error: userErr || 'User not found' });
      return;
    }

    const newComment = {
      comment: String(commentText),
      date_time: new Date(),
      user_id: user._id
    };

    let photoObjectId;
    try {
      photoObjectId = mongoose.Types.ObjectId(photoId);
    } catch (e) {
      response.status(400).json({ error: 'Invalid photo id' });
      return;
    }

    Photo.findOneAndUpdate({ _id: photoObjectId }, { $push: { comments: newComment } }, { new: true })
      .populate({ path: 'comments.user_id', model: 'User', select: 'first_name last_name _id' })
      .exec(function (err, updatedPhoto) {
        if (err || !updatedPhoto) {
          response.status(400).json({ error: err || 'Photo not found' });
          return;
        }

        const photoObj = updatedPhoto.toObject();
        photoObj.comments = photoObj.comments.map((c) => ({
          _id: c._id,
          comment: c.comment,
          date_time: c.date_time,
          user: c.user_id ? { _id: c.user_id._id, first_name: c.user_id.first_name, last_name: c.user_id.last_name } : undefined
        }));

        response.status(200).json(photoObj.comments);
      });
  });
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
