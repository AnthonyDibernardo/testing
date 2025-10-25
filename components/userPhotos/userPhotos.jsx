import React from 'react';
import {
  Typography
} from '@mui/material';
import './userPhotos.css';
const images = require.context('../../images', false, /\.(jpg)$/);
/**
 * Define UserPhotos, a React componment of project #5
 */
class UserPhotos extends React.Component {
  constructor(props) {
    super(props);

  }

/* eslint-disable global-require */
render() {
    const user = window.models.photoOfUserModel(this.props.match.params.userId); 
    console.log(user);
    console.log(user[0].file_name);
    const test = user[0].file_name;
    const imagePath = require(`../../images/${test}`).default;
    return (
        <div id="photos">
            <img src="/images/took1.jpg" alt="Test" />
            <Typography variant="body1">
                This should be the UserPhotos view of the PhotoShare app. Since
                it is invoked from React Router the params from the route will be
                in property match. So this should show details of user:
                {this.props.match.params.userId} You can fetch the model for the user from
                window.models.photoOfUserModel(userId):
                <Typography variant="caption">
                    {JSON.stringify(window.models.photoOfUserModel(user))}
                </Typography>
            </Typography>
        </div>
    );
  }
}

export default UserPhotos;
