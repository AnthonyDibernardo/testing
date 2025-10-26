import React from 'react';
import {
  Divider,
  List,
  ListItem,
  ListItemText,
  Typography,
}
from '@mui/material';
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
        <Typography variant="h6" style={{ marginBottom: 16 }}>
          Users
        </Typography>
        <List component="nav">
          {users.map((user, index) => (
            <div key={user._id}>
              <ListItem button>
                <ListItemText 
                  primary={`${user.first_name} ${user.last_name}`}
                  secondary={user.location}
                />
              </ListItem>
              {index < users.length - 1 && <Divider />}
            </div>
          ))}
        </List>
      </div>
    );
  }
}

export default UserList;
