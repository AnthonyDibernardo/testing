import React from 'react';
import {
  Typography,
  Card,
  CardMedia,
  CardContent,
  Grid,
  Box
} from '@mui/material';
import './userPhotos.css';
const images = require.context('../../images', false, /\.(jpg)$/);
/**
 * Define UserPhotos, a React componment of project #5
 */
class UserPhotos extends React.Component {
  constructor(props) {
    super(props);

  }

  render() {
    const userId = this.props.match.params.userId;
    const photos = window.models.photoOfUserModel(userId);
    const user = window.models.userModel(userId);
    
    if (!user) {
      return (
        <Typography variant="h6" color="error">
          User not found
        </Typography>
      );
    }
    
    if (!photos || photos.length === 0) {
      return (
        <div>
          <Typography variant="h4" gutterBottom>
            Photos of {user.first_name} {user.last_name}
          </Typography>
          <Typography variant="body1">
            No photos found for this user.
          </Typography>
        </div>
      );
    }

    return (
      <div>
        <Typography variant="h4" gutterBottom>
          Photos of {user.first_name} {user.last_name}
        </Typography>
        <Grid container spacing={2}>
          {photos.map((photo) => (
            <Grid item xs={12} sm={6} md={4} key={photo._id}>
              <Card>
                <CardMedia
                  component="img"
                  height="200"
                  image={`images/${photo.file_name}`}
                  alt={`Photo by ${user.first_name} ${user.last_name}`}
                  sx={{ objectFit: 'cover' }}
                />
                <CardContent>
                  <Typography variant="body2" color="text.secondary">
                    {new Date(photo.date_time).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </Typography>
                  {photo.comments && photo.comments.length > 0 && (
                    <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                      {photo.comments.length} comment{photo.comments.length !== 1 ? 's' : ''}
                    </Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </div>
    );
  }
}

export default UserPhotos;
