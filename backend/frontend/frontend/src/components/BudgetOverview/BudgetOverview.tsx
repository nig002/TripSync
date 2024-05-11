import { Box, Typography } from "@mui/material";
import React from "react";

const BudgetOverview: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" color="primary" sx={{ mb: 2 }}>
        Budget Overview
      </Typography>
    </Box>
  );
};

export default BudgetOverview;
