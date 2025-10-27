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
    };
  }

  componentDidMount() {
    const userId = this.props.match.params.userId;

    // Load mock data first
    const user = window.models.userModel(userId);
    const photos = window.models.photoOfUserModel(userId);

    this.setState({ user, photos });
  }

  render() {
    const { user, photos } = this.state;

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
        <TopBar title={`Photos of ${user.first_name} ${user.last_name}`} />
        <div className="photo-content">
          <Grid container spacing={2}>
            {photos.length > 0 ? (
              photos.map((photo) => (
                <Grid item xs={12} sm={6} md={4} key={photo._id}>
                  <Card>
                    <CardMedia
                      component="img"
                      height="200"
                      image={`images/${photo.file_name}`}
                      alt={`Photo by ${user.first_name} ${user.last_name}`}
                    />
                    <CardContent>
                      <Typography variant="body2" color="text.secondary">
                        Uploaded: {new Date(photo.date_time).toLocaleString()}
                      </Typography>

                      <Divider sx={{ my: 1 }} />
                      <Typography variant="h6">Comments</Typography>

                      {photo.comments && photo.comments.length > 0 ? (
                        photo.comments.map((comment, idx) => (
                          <div key={idx} style={{ marginBottom: '10px' }}>
                            <Typography variant="body2">
                              <Link
                                to={`/users/${comment.user._id}`}
                                style={{ textDecoration: 'none', color: '#1976d2' }}
                              >
                                <strong>
                                  {comment.user.first_name} {comment.user.last_name}
                                </strong>
                              </Link>
                              : {comment.comment}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {new Date(comment.date_time).toLocaleString()}
                            </Typography>
                          </div>
                        ))
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          No comments yet.
                        </Typography>
                      )}
                    </CardContent>
                  </Card>
                </Grid>
              ))
            ) : (
              <Typography>No photos found for this user.</Typography>
            )}
          </Grid>
        </div>
      </div>
    );
  }
}

export default UserPhotos;
