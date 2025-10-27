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
import './userDetail.css';


/**
 * Define UserDetail, a React component of project #5
 */
class UserDetail extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    const userId = this.props.match.params.userId;
    const user = window.models.userModel(userId);
    
    if (!user) {
      return (
      <div>
          <TopBar title="User Not Found" />
          <Typography variant="h6" color="error">
          User not found
          </Typography>
      </div>
      );
    }
    
    return (
    <div>
      <TopBar title={`Details of ${user.first_name} ${user.last_name}`} />
      <Card>
        <CardContent>
          <Typography variant="h4" gutterBottom>
            {user.first_name} {user.last_name}
          </Typography>
          
          <Box sx={{ mb: 2 }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              Location:
            </Typography>
            <Typography variant="body1" sx={{ mb: 2 }}>
              {user.location}
            </Typography>
          </Box>
          
          <Box sx={{ mb: 2 }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              Occupation:
            </Typography>
            <Typography variant="body1" sx={{ mb: 2 }}>
              {user.occupation}
            </Typography>
          </Box>
          
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              Description:
            </Typography>
            <Typography variant="body1" sx={{ mb: 2 }}>
              {user.description}
            </Typography>
          </Box>
          
          <Button 
            component={Link}
            to={`/photos/${userId}`}
            variant="contained" 
            color="primary"
            size="large"
          >
            View {user.first_name}&apos;s Photos
          </Button>
        </CardContent>
      </Card>
    </div>
    );
  }
}

export default UserDetail;
