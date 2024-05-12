import React from "react";
import { buttonTheme } from "../../themes/customTheme";
import CreateExpence from "../CreateExpense/CreateExpense";

import {
  Avatar,
  Box,
  Button,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemAvatar,
  ListItemText,
  Paper,
  ThemeProvider,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";

const style = {
  bgcolor: "#ffffff",
  color: "#00458b",
  borderRadius: 5,
  p: 4,
  display: "flex",
  flexDirection: "column",
  alignItems: "start",
  marginTop: "1rem",
};

interface Expense {
  name: string;
  description: string;
  amount: number;
  paid_by: string;
  split: boolean;
  date?: Date;
}

const expenses: Expense[] = [
  {
    name: "Food",
    description: "Food for the trip",
    amount: 2000,
    paid_by: "Jørgen",
    split: true,
  },
  {
    name: "Shopping",
    description: "Shopping for the trip",
    amount: 1250,
    paid_by: "Jørgen",
    split: false,
  },
  {
    name: "Transport",
    description: "Transport for the trip",
    amount: 1700,
    paid_by: "Alex",
    split: true,
  },
  {
    name: "Lodging",
    description: "Hotel for the trip",
    amount: 2500,
    paid_by: "Alex",
    split: true,
  },
  {
    name: "Activities",
    description: "Activities for the trip",
    amount: 1500,
    paid_by: "Sivert",
    split: true,
  },
  {
    name: "Concert tickets",
    description: "Tickets for the concert",
    amount: 800,
    paid_by: "Nemanja",
    split: true,
  },
];

const BudgetOverview: React.FC = () => {
  const [createExpenseOpen, setCreateExpenseOpen] = React.useState(false);

  const openCreateExpenseModal = () => {
    setCreateExpenseOpen(true);
  };

  return (
    <>
      <Box sx={{ alignItems: "center" }}>
        <Box sx={{ display: "flex", justifyContent: "right" }}>
          <ThemeProvider theme={buttonTheme}>
            <Button
              variant="contained"
              color="primary"
              size="small"
              aria-label="add"
              onClick={openCreateExpenseModal}
              sx={{ zIndex: 1 }}
            >
              <AddIcon sx={{ mr: 1 }} />
              Add expense
            </Button>
          </ThemeProvider>
        </Box>
        
        <Paper elevation={5} square={false} sx={style}>
          <h1>kr 3580</h1>
          <p>Add expenses to setup budget for the trip.</p>
        </Paper>

        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <Typography
            sx={{ mt: 4, mb: 0, color: "#00458b" }}
            variant="h6"
            component="div"
          >
            Expenses
          </Typography>
          <List sx={{ alignItems: "center" }}>
            {expenses.map((expense, index) => (
              <ListItem
                key={index}
                sx={{ color: "#00458b" }}
                secondaryAction={
                  <IconButton edge="end" aria-label="delete" onClick={() => {}}>
                    <DeleteIcon />
                  </IconButton>
                }
              >
                <ListItemAvatar>
                  <Avatar sx={{ backgroundColor: "#deae68" }}>
                    <AttachMoneyIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={expense.name}
                  secondary={expense.description}
                />
                <Typography variant="body1" align="right">
                  kr {expense.amount}
                </Typography>
              </ListItem>
            ))}
            <ListItemButton
              onClick={openCreateExpenseModal}
              sx={{ color: "#00458b" }}
            >
              <ListItemAvatar>
                <Avatar sx={{ backgroundColor: "#00458b" }}>
                  <AddIcon />
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary="Add expense" />
            </ListItemButton>
          </List>
        </Box>
      </Box>
      <CreateExpence open={createExpenseOpen} setOpen={setCreateExpenseOpen} />
    </>
  );
};

export default BudgetOverview;
