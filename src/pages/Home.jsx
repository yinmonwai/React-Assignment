import { useEffect, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  Box,
  Button,
  Typography,
  Stack,
  Card,
  CardContent,
  CircularProgress,
} from "@mui/material";
import api from "../services/api";

export default function Home() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHello = async () => {
      try {
        // Use Axios get method
        const res = await api.get("/hello"); //  Fixed
        setMessage(res.data.msg);
      } catch (err) {
        console.error("Error fetching /hello:", err);
        setMessage("Server not reachable");
      } finally {
        setLoading(false);
      }
    };

    fetchHello();
  }, []);

  const isLoggedIn = Boolean(localStorage.getItem("token")); // check token

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f5f6fa",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 2,
      }}
    >
      <Card sx={{ width: 480, borderRadius: 3 }}>
        <CardContent sx={{ p: 4, textAlign: "center" }}>
          <Typography variant="h4" gutterBottom>
            Welcome My Project
          </Typography>

          {loading ? (
            <CircularProgress sx={{ mt: 3 }} />
          ) : (
            <Typography sx={{ mt: 2, fontSize: 18 }}>
              {message}
            </Typography>
          )}

          <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: 4 }}>
            {!isLoggedIn ? (
              <>
                <Button component={RouterLink} to="/login" variant="contained">
                  Login
                </Button>
                <Button component={RouterLink} to="/register" variant="outlined">
                  Register
                </Button>
              </>
            ) : (
              <Button
                component={RouterLink}
                to="/dashboard"
                variant="contained"
                color="secondary"
              >
                Dashboard
              </Button>
            )}
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}


