import React from 'react';
import {
  Typography,
  Button,
  Box,
  Card,
  CardContent
} from '@mui/material';
import { Link } from 'react-router-dom';
import TopBar from '../topBar/TopBar';
import fetchModel from '../../lib/fetchModelData';
import './userDetail.css';


/**
 * Define UserDetail, a React component of project #5
 */
class UserDetail extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      user: null,
      error: null
    };
  }

  componentDidMount() {
    const userId = this.props.match.params.userId;
    fetchModel(`/user/${userId}`)
      .then(response => {
        this.setState({ user: response.data });
      })
      .catch(error => {
        console.error('Failed to fetch user:', error);
        this.setState({ 
          error: error.status === 400 ? 'User not found' : 'Error loading user'
        });
      });
  }

  
  render() {
    const { user, error } = this.state;

    if (error) {
      return (
        <div>
          <TopBar title="Error" />
          <Typography variant="h6" color="error">
            {error}
          </Typography>
        </div>
      );
    }

    if (!user) {
      return (
        <div>
          <TopBar title="Loading..." />
        </div>
      );
    }

    return (
    <div>
      <TopBar title="User Detail" />
      <Card className="userDetail-card">
        <CardContent className="userDetail-content">
          <Typography variant="h4" className="userDetail-heading">
            {`${user.first_name} ${user.last_name}`}
          </Typography>
          
          <Typography className="userDetail-field">
            <strong>Location:</strong> {user.location}
          </Typography>
          
          <Typography className="userDetail-field">
            <strong>Occupation:</strong> {user.occupation}
          </Typography>
          
          <Typography className="userDetail-field">
            <strong>Description:</strong> {user.description}
          </Typography>

          <div className="userDetail-actions">
            <Button 
              component={Link} 
              to={`/photos/${user._id}`}
              variant="contained" 
              color="primary"
            >
              View Photos
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
    );
  }
}

export default UserDetail;
