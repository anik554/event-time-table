import { Box, Typography } from "@mui/material";

export const Header = () => (
  <Box
    sx={{
      p: 2,
      textAlign: "center",
      color: "white",
      fontWeight: "bold",
      background:
        "linear-gradient(90deg, #6a11cb 0%, #2575fc 50%, #ff7e5f 100%)",
      boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
      borderRadius: 2,
    }}
  >
    <Typography variant="h4" fontWeight="bold">
      Event Time Table
    </Typography>
  </Box>
);
