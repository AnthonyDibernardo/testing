import React from 'react';
import {
  Typography
} from '@mui/material';
import './userDetail.css';


/**
 * Define UserDetail, a React component of project #5
 */
class UserDetail extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
      const user= window.models.userModel(this.props.match.params.userId);
    return (
      <Typography variant="body1">
        <p>This UserID matches the user {user.first_name} {user.last_name}</p>
        <p>Location: {user.location}</p>
        <p>Description: {user.description}</p>
        <p>Occupation: {user.occupation}</p>
      </Typography>
    );
  }
}

export default UserDetail;
