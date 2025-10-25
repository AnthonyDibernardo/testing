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
            This UserID matches the user {user.first_name} {user.last_name}
            <br></br>
            Location: {user.location}
            <br></br>
            Description: {user.description}
            <br></br>
            Occupation: {user.occupation}
        </Typography>
    );
  }
}

export default UserDetail;
