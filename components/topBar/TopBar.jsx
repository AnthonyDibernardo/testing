import React from 'react';
import {
  AppBar, Toolbar, Typography, Grid
} from '@mui/material';
import axios from 'axios';
import './TopBar.css';

/**
 * Define TopBar, a React component of project #5
 */
class TopBar extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      version: undefined,
      schemaVersion: undefined
    };
  }

  componentDidMount() {
    axios.get('/test/info')
      .then(response => {
        this.setState({
          version: response.data.__v,
          schemaVersion: new Date(response.data.load_date_time).toLocaleString()
        });
      })
      .catch(error => {
        console.error('Failed to fetch version info:', error);
      });
  }

  render() {
    const { version, schemaVersion } = this.state;
    
    return (
      <AppBar className="topbar-appBar" position="absolute">
        <Toolbar>
          <Grid container className="topbar-grid">
            <Grid item xs={4}>
              <Typography variant="h5" color="inherit">
                Team 10
              </Typography>
            </Grid>
            <Grid item xs={4}>
              <Typography 
                variant="h5" 
                color="inherit" 
                className="topbar-title"
              >
                {this.props.title || 'Photo App'}
              </Typography>
            </Grid>
            <Grid item xs={4}>
              <Typography 
                variant="body2" 
                color="inherit" 
                className="topbar-version"
              >
                {version && `v${version}`}
                {schemaVersion && ` (Schema v${schemaVersion})`}
              </Typography>
            </Grid>
          </Grid>
        </Toolbar>
      </AppBar>
    );
  }
}

export default TopBar;