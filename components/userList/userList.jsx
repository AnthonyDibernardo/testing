import React from 'react';
import {
  Divider,
  List,
  ListItemButton,
  ListItemText,
  Typography,
  CircularProgress,
  Box
}
from '@mui/material';
import axios from 'axios';
import TopBar from '../topBar/TopBar';
import './userList.css';

/**
 * Define UserList, a React component of project #5
 */
class UserList extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      users: [],
      loading: true,
      error: null
    };
  }

  componentDidMount() {
    axios({
        method: "get",
        url: '/user/list'
    })
      .then((response) => {
        this.setState({
          users: response.data,
          loading: false
        });
      })
      .catch((error) => {
        this.setState({
          error: error.statusText || 'Failed to load users',
          loading: false
        });
      });
  }

  render() {
    const { users, loading, error } = this.state;

    if (loading) {
      return (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
          <CircularProgress />
        </Box>
      );
    }

    if (error) {
      return (
        <Typography variant="body1" color="error" sx={{ p: 2 }}>
          Error: {error}
        </Typography>
      );
    }
    
    return (
      <div>
        <TopBar title="User List" />
        <div className="user-list-content">
          <Typography variant="h6" style={{ marginBottom: 16 }}>
            Users
          </Typography>
          <List component="nav">
            {users.map((user, index) => (
              <div key={user._id}>
                <ListItemButton component="a" href={`photo-share.html#/users/${user._id}`}>
                  <ListItemText 
                    primary={`${user.first_name} ${user.last_name}`}
                    secondary={user.location}
                  />
                </ListItemButton>
                {index < users.length - 1 && <Divider />}
              </div>
            ))}
          </List>
        </div>
      </div>
    );
  }
}

export default UserList;
