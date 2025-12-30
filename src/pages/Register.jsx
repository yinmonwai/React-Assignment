import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  InputAdornment,
  IconButton,
  Link,
  CircularProgress,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import api from '../services/api';

export default function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageColor, setMessageColor] = useState('red');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const form = new FormData(e.target);

    try {
      const res = await api.post('/register', {
        username: form.get('username'),
        email: form.get('email'),
        password: form.get('password'),
      });

      if (res.data.code === 0) {
        setMessage('Registration successful! Redirecting to login...');
        setMessageColor('green');
        e.target.reset();
        // Redirect after 1 second
        setTimeout(() => navigate('/login'), 1000);
      } else {
        setMessage(res.data.msg || 'Registration failed.');
        setMessageColor('red');
      }
    } catch (err) {
      setMessage(err.response?.data?.msg || 'Registration error');
      setMessageColor('red');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: '#f5f6fa',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        p: 2,
      }}
    >
      <Card sx={{ width: 420, borderRadius: 3, boxShadow: 3 }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h5" align="center" mb={3}>
            Register
          </Typography>

          {message && (
            <Typography
              align="center"
              sx={{ mb: 2, color: messageColor, fontWeight: 500 }}
            >
              {message}
            </Typography>
          )}

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              name="username"
              label="Username"
              margin="normal"
              required
            />

            <TextField
              fullWidth
              name="email"
              label="Email"
              margin="normal"
              type="email"
              required
            />

            <TextField
              fullWidth
              name="password"
              label="Password"
              type={showPassword ? 'text' : 'password'}
              margin="normal"
              required
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              fullWidth
              type="submit"
              variant="contained"
              sx={{
                mt: 3,
                py: 1.5,
                borderRadius: 2,
                backgroundColor: '#5b6bd5',
                '&:hover': { backgroundColor: '#4754c4' },
              }}
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} sx={{ color: '#fff' }} /> : 'REGISTER'}
            </Button>
          </form>

          <Typography align="center" mt={3}>
            Already have an account?{' '}
            <Link href="/login" underline="hover">
              Login
            </Link>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}

