import React from 'react';
import {
  Typography,
  Button,
  Box,
  Card,
  CardContent,
  CircularProgress
} from '@mui/material';
import axios from 'axios';
import { Link } from 'react-router-dom';
import TopBar from '../topBar/TopBar';
import './userDetail.css';


/**
 * Define UserDetail, a React component of project #5
 */
class UserDetail extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      user: null,
      loading: true,
      error: null
    };
  }

  componentDidMount() {
    this.fetchUserData();
  }

  componentDidUpdate(prevProps) {
    // Reload data if userId changes
    if (prevProps.match.params.userId !== this.props.match.params.userId) {
      this.fetchUserData();
    }
  }

  fetchUserData() {
    const userId = this.props.match.params.userId;
    this.setState({ loading: true, error: null });

    axios({
        method: 'get',
        url: `/user/${userId}`
    })
      .then((response) => {
        this.setState({
          user: response.data,
          loading: false
        });
      })
      .catch((error) => {
        this.setState({
          error: error.statusText || 'Failed to load user',
          loading: false
        });
      });
  }

  render() {
    const { user, loading, error } = this.state;
    const userId = this.props.match.params.userId;

    if (loading) {
      return (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
          <CircularProgress />
        </Box>
      );
    }

    if (error || !user) {
      return (
      <div>
          <TopBar title="User Not Found" />
          <Typography variant="h6" color="error">
          {error || 'User not found'}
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
