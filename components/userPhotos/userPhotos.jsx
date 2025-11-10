import React from 'react';
import {
  Typography,
  Card,
  CardMedia,
  CardContent,
  Grid,
  Divider
} from '@mui/material';
import { Link } from 'react-router-dom';
import TopBar from '../topBar/TopBar';
import fetchModel from '../../lib/fetchModelData';
import './userPhotos.css';

/**
 * UserPhotos component — loads data from mock modelData first
 */
class UserPhotos extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      user: null,
      photos: [],
      errorMsg: null
    };
  }

  componentDidMount() {
    const userId = this.props.match.params.userId;
    
    // Fetch user photos from API
    fetchModel(`/photosOfUser/${userId}`)
      .then((response) => {
        this.setState({ photos: response.data });
        // Also fetch user details
        return fetchModel(`/user/${userId}`);
      })
      .then((response) => {
        this.setState({ user: response.data });
      })
      .catch((error) => {
        console.error('Failed to fetch photos:', error);
        this.setState({ 
          errorMsg: error.status === 400 ? 
            'User not found' : 
            'Error loading photos'
        });
      });
  }

  render() {
    const { user, photos, errorMsg } = this.state;

    if (errorMsg) {
      return (
        <div>
          <TopBar title="Error" />
          <Typography 
            variant="h6" 
            color="error"
            className="photo-error"
          >
            {errorMsg}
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
        <TopBar title={`Photos of ${user.first_name} ${user.last_name}`} />
        <div className="photo-content">
          <Grid container spacing={3} className="photo-grid">
            {photos.map(photo => (
              <Grid item xs={12} sm={6} md={4} key={photo._id}>
                <Card className="photo-card">
                  <CardMedia
                    className="photo-media"
                    image={`/images/${photo.file_name}`}
                    title={`Photo by ${user.first_name}`}
                  />
                  <CardContent className="photo-comments">
                    <Typography variant="caption" color="textSecondary">
                      Posted: {new Date(photo.date_time).toLocaleString()}
                    </Typography>
                    <Divider style={{ margin: '8px 0' }} />
                    {photo.comments.map(comment => (
                      <div key={comment._id} className="comment-item">
                        <Typography variant="body2">
                          <Link to={`/users/${comment.user._id}`}>
                            {`${comment.user.first_name} ${comment.user.last_name}`}
                          </Link>
                        </Typography>
                        <Typography variant="body2" color="textSecondary">
                          {comment.comment}
                        </Typography>
                        <Typography variant="caption" color="textSecondary">
                          {new Date(comment.date_time).toLocaleString()}
                        </Typography>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </div>
      </div>
    );
  }
}

export default UserPhotos;
