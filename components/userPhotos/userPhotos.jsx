import React from 'react';
import {
  Typography,
  Card,
  CardMedia,
  CardContent,
  Grid,
  Box,
  Divider,
  Paper,
  Avatar,
  CircularProgress
} from '@mui/material';
import { Link } from 'react-router-dom';
import axios from 'axios';
import TopBar from '../topBar/TopBar';
import './userPhotos.css';


/**
 * Define UserPhotos, a React componment of project #5
 */
class UserPhotos extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      user: null,
      photos: [],
      newComments: {},
      loading: true,
      error: null
    };
  }

  componentDidMount() {
    this.fetchData();
  }

  componentDidUpdate(prevProps) {
    // Reload data if userId changes
    if (prevProps.match.params.userId !== this.props.match.params.userId) {
      this.fetchData();
    }
  }

  fetchData() {
    const userId = this.props.match.params.userId;
    this.setState({ loading: true, error: null });

    // Fetch both user info and photos
    Promise.all([
      axios({
          method: 'get',
          url: `/user/${userId}`
      }),
      axios({
          method: 'get',
          url: `/photosOfUser/${userId}`
      })
    ])
      .then(([userResponse, photosResponse]) => {
        this.setState({
          user: userResponse.data,
          photos: photosResponse.data,
          loading: false
        });
      })
      .catch((error) => {
        this.setState({
          error: error.statusText || 'Failed to load data',
          loading: false
        });
      });
  }

  handleCommentChange(photoId, value) {
    this.setState(prev => ({
      newComments: {
        ...prev.newComments,
        [photoId]: value
      }
    }));
  }

  handleCommentSubmit(photoId) {
    const text = (this.state.newComments && this.state.newComments[photoId]) || '';
    if (!text || String(text).trim().length === 0) return;
    axios.post(`/commentsOfPhoto/${photoId}`, { comment: text })
      .then((res) => {
        // res.data is the updated comments array
        const updatedComments = res.data;
        this.setState(prev => ({
          photos: prev.photos.map(p => p._id === photoId ? { ...p, comments: updatedComments } : p),
          newComments: { ...prev.newComments, [photoId]: '' }
        }));
      })
      .catch(err => {
        console.error('Failed to post comment', err);
      });
  }

  render() {
    const { user, photos, loading, error } = this.state;

    if (loading) {
      return (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
          <CircularProgress />
        </Box>
      );
    }

    if (error || !user) {
      return (
        <div>
          <TopBar title="User Not Found" />
          <Typography variant="h6" color="error">
            {error || 'User not found'}
          </Typography>
        </div>
      );
    }
    
    if (!photos || photos.length === 0) {
      return (
        <div>
          <TopBar title={`Photos of ${user?.first_name} ${user?.last_name}`} />
          <Typography variant="body1">
            No photos found for this user.
          </Typography>
        </div>
      );
    }

    return (
      <div>
        <TopBar title={`Photos of ${user?.first_name} ${user?.last_name}`} />
        <div className="photo-content">
          <Grid container spacing={3}>
          {photos.map((photo) => (
            <Grid item xs={12} key={photo._id}>
              <Card elevation={3}>
                <Grid container>
                  {/* Photo Section */}
                  <Grid item xs={12} md={5}>
                    <CardMedia
                      component="img"
                      height="300"
                      image={`images/${photo.file_name}`}
                      alt={`Photo by ${user?.first_name} ${user?.last_name}`}
                      sx={{ objectFit: 'cover', height: '100%' }}
                    />
                  </Grid>
                  
                  {/* Photo Info and Comments Section */}
                  <Grid item xs={12} md={7}>
                    <CardContent>
                      {/* Photo Date/Time */}
                      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                        📅 {new Date(photo.date_time).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </Typography>
                      
                      <Divider sx={{ my: 2 }} />
                      
                      {/* Comments Section */}
                      {photo.comments && photo.comments.length > 0 ? (
                        <Box>
                          <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            💬 Comments ({photo.comments.length})
                          </Typography>
                          <Box sx={{ maxHeight: '250px', overflowY: 'auto', pr: 1 }}>
                            {photo.comments.map((comment, index) => (
                              <Paper 
                                key={comment._id} 
                                elevation={1} 
                                sx={{ 
                                  p: 2, 
                                  mb: 2,
                                  backgroundColor: '#f5f5f5',
                                  borderLeft: '4px solid #1976d2'
                                }}
                              >
                                {/* Commenter Info */}
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                  <Avatar 
                                    sx={{ 
                                      width: 32, 
                                      height: 32, 
                                      mr: 1.5,
                                      bgcolor: '#1976d2',
                                      fontSize: '0.875rem'
                                    }}
                                  >
                                    {comment.user?.first_name[0]}{comment.user?.last_name[0]}
                                  </Avatar>
                                  <Box sx={{ flexGrow: 1 }}>
                                    <Typography variant="subtitle2" fontWeight="bold">
                                      {comment.user?.first_name} {comment.user?.last_name}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                      {new Date(comment.date_time).toLocaleDateString('en-US', {
                                        month: 'short',
                                        day: 'numeric',
                                        year: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                      })}
                                    </Typography>
                                  </Box>
                                {console.log(photo)}
                                </Box>
                                
                                {/* Comment Text */}
                                <Typography variant="body2" sx={{ pl: 5 }}>
                                  {comment.comment}
                                </Typography>
                              </Paper>
                            ))}
                          </Box>
                        </Box>
                      ) : (
                        <Box sx={{ textAlign: 'center', py: 3 }}>
                          <Typography variant="body2" color="text.secondary">
                            No comments yet
                          </Typography>
                        </Box>
                      )}
                      {/* New comment input */}
                      <Box sx={{ mt: 2, display: 'flex', gap: 1, alignItems: 'center' }}>
                        <input
                          type="text"
                          placeholder="Write a comment..."
                          value={this.state.newComments && this.state.newComments[photo._id] ? this.state.newComments[photo._id] : ''}
                          onChange={(e) => this.handleCommentChange(photo._id, e.target.value)}
                          style={{ flex: 1, padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                        />
                        <button
                          onClick={() => this.handleCommentSubmit(photo._id)}
                          style={{ padding: '8px 12px', background: '#1976d2', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                        >
                          Post
                        </button>
                      </Box>
                    </CardContent>
                  </Grid>
                </Grid>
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
