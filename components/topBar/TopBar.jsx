import React from 'react';
import {
  AppBar, Toolbar, Typography, Grid
} from '@mui/material';
import './TopBar.css';

/**
 * Define TopBar, a React component of project #5
 */
class TopBar extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <AppBar className="topbar-appBar" position="absolute">
        <Toolbar>
          <Grid container>
            <Grid item xs={6}>
              <Typography variant="h5" color="inherit">
                Team 10
              </Typography>
            </Grid>
            <Grid item xs={6} style={{ textAlign: 'right' }}>
              <Typography variant="h5" color="inherit">
                {this.props.title || 'Photo App'}
              </Typography>
            </Grid>
          </Grid>
        </Toolbar>
      </AppBar>
    );
  }
}

export default TopBar;
