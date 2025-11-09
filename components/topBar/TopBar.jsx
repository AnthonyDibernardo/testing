import React from 'react';
import {
  AppBar, Toolbar, Typography, Grid
} from '@mui/material';
import './TopBar.css';
import fetchModel from '../../lib/fetchModelData';

/**
 * Define TopBar, a React component of project #5
 */
class TopBar extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      version: ''
    };
  }

  componentDidMount() {
    fetchModel('/test/info')
    .then((response) => {
      this.setState({ version: response.data.version });
    })
    .catch((error) => {
      console.error('Failed to fetch version info:', error);
    });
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
              <Typography variant="body2" color="inherit">
                Version: {this.state.version || 'N/A'}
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
