import React from 'react';
import {
  Divider,
  List,
  ListItemButton,
  ListItemText,
  Typography,
}
from '@mui/material';
import TopBar from '../topBar/TopBar';
import './userList.css';

/**
 * Define UserList, a React component of project #5
 */
class UserList extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    const users = window.models.userListModel();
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
