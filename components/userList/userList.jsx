import React from 'react';
import {
  Divider,
  List,
  ListItemButton,
  ListItemText,
  Typography,
}
from '@mui/material';
import { Link } from 'react-router-dom';
import TopBar from '../topBar/TopBar';
import fetchModel from '../../lib/fetchModelData';
import './userList.css';

/**
 * Define UserList, a React component of project #5
 */
class UserList extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      users: [],
      error: null
    };
  }

  componentDidMount() {
    fetchModel("/users")
      .then(response => {
        this.setState({ users: response.data });
      })
      .catch(error => {
        console.error('Failed to fetch users:', error);
        this.setState({ 
          error: 'Error loading users'
        });
      });
  }

  
  render() {
    const { users, error } = this.state;

    if (error) {
      return (
        <div>
          <TopBar title="Error" />
          <Typography 
            variant="h6" 
            color="error"
            className="user-list-error"
          >
            {error}
          </Typography>
        </div>
      );
    }

    return (
      <div>
        <TopBar title="User List" />
        <div className="user-list-content">
          <div className="user-list-container">
            <Typography 
              variant="h6" 
              className="user-list-header"
            >
              Users
            </Typography>
            <List component="nav">
              {users.map((user, index) => (
                <div key={user._id}>
                  <ListItemButton 
                    component={Link} 
                    to={`/users/${user._id}`}
                    className="user-list-item"
                  >
                    <ListItemText 
                      primary={`${user.first_name} ${user.last_name}`}
                    />
                  </ListItemButton>
                  {index < users.length - 1 && <Divider />}
                </div>
              ))}
            </List>
          </div>
        </div>
      </div>
    );
  }
}

export default UserList;
