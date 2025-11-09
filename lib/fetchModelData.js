//var Promise = require("Promise");

/**
  * FetchModel - Fetch a model from the web server.
  *     url - string - The URL to issue the GET request.
  * Returns: a Promise that should be filled
  * with the response of the GET request parsed
  * as a JSON object and returned in the property
  * named "data" of an object.
  * If the requests has an error the promise should be
  * rejected with an object contain the properties:
  *    status:  The HTTP response status
  *    statusText:  The statusText from the xhr request
  *
*/


function fetchModel(url) {
  return new Promise(function(resolve, reject) {
<<<<<<< HEAD
      fetch(url)
        .then(function(response) {
          if (!response.ok) {
            reject({
              status: response.status,
              statusText: response.statusText
            });
            return;
          }
          
          return response.json();
        })
        .then(function(data) {
          resolve({ data: data });
        })
        .catch(function(error) {
          reject({
            status: 0,
            statusText: error.message || 'Network error'
          });
        });
=======
      //console.log(url);
      //setTimeout(() => reject({status: 501, statusText: "Not Implemented"}),0);
      // On Success return:
      // resolve({data: getResponseObject});
      const xhr = new XMLHttpRequest();
      xhr.open("GET", url);

      xhr.onload = function () {
        if (xhr.status === 200) {
          try {
            const data = JSON.parse(xhr.responseText);
            resolve({ data });
          } catch (error) {
            reject({ status: 500, statusText: "Invalid JSON response" });
          }
        } else {
          reject({ status: xhr.status, statusText: xhr.statusText });
        }
      };

      xhr.onerror = function () {
        reject({ status: xhr.status, statusText: xhr.statusText || "Network Error" });
      };

      xhr.send();
>>>>>>> origin/fix/fetchmodel-error-handling
  });
}

export default fetchModel;
