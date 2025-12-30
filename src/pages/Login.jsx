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
  CircularProgress,
  Link,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import api from '../services/api';

export default function Login() {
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
      const res = await api.post('/login', {
        email: form.get('email'),
        password: form.get('password'),
      });

      if (res.data.code === 0) {
        // Save token to localStorage
        localStorage.setItem('token', res.data.data.token);
        setMessage('Login successful! Redirecting...');
        setMessageColor('green');

        // Redirect after short delay
        setTimeout(() => navigate('/dashboard'), 800);
      } else {
        setMessage(res.data.msg || 'Login failed');
        setMessageColor('red');
      }
    } catch (err) {
      setMessage(err.response?.data?.msg || 'Server error');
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
            Login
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
              name="email"
              label="Email"
              type="email"
              margin="normal"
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
              {loading ? <CircularProgress size={24} sx={{ color: '#fff' }} /> : 'LOGIN'}
            </Button>
          </form>

          <Typography align="center" mt={3}>
            Don't have an account?{' '}
            <Link href="/register" underline="hover">
              Register
            </Link>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}

