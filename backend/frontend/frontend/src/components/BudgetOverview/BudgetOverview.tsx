import React from "react";
import { buttonTheme } from "../../themes/customTheme";
import CreateExpence from "../CreateExpense/CreateExpense";
import EditExpence from "../EditExpense/EditExpense";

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
  Collapse,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";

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

interface BudgetOverviewProps {
  planId: number;
  userId: number;
}

const BudgetOverview: React.FC<BudgetOverviewProps> = ({ planId, userId }) => {
  const [createExpenseOpen, setCreateExpenseOpen] = React.useState(false);
  const [editExpenseOpen, setEditExpenseOpen] = React.useState(false);

  const [expensesOpen, setExpensesOpen] = React.useState(true);

  const openCreateExpenseModal = () => {
    setCreateExpenseOpen(true);
  };

  const openEditExpenseModal = () => {
    setEditExpenseOpen(true);
  };

  const deleteExpense = () => {
    console.log("Not implemented");
  };

  return (
    <>
      <Box sx={{ alignItems: "center" }}>
        <Box sx={{ display: "flex", justifyContent: "right" }}>
          <ThemeProvider theme={buttonTheme}>
            <Button
              variant="contained"
              color="primary"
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
          <Typography variant="h4">kr 3580</Typography>
          <Typography variant="body1">
            Add expenses to setup budget for the trip.
          </Typography>
        </Paper>

        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <Typography
            variant="h5"
            component="div"
            onClick={() => setExpensesOpen(!expensesOpen)}
            sx={{ mt: 4, mb: 0, color: "#00458b", alignSelf: "start" }}
          >
            {expensesOpen ? (
              <ExpandLess sx={{ mr: 1 }} />
            ) : (
              <ExpandMore sx={{ mr: 1 }} />
            )}
            Expenses
          </Typography>
          <Collapse in={expensesOpen} timeout="auto" unmountOnExit>
            {expenses.length === 0 ? (
              <Typography
                color="primary"
                variant="body1"
                sx={{ alignSelf: "start" }}
              >
                You haven’t added any expenses yet.
              </Typography>
            ) : (
              <List sx={{ alignItems: "center" }}>
                {expenses.map((expense, index) => {
                  const [hovered, setHovered] = React.useState(false);

                  return (
                    <ListItem
                      key={index}
                      onClick={openEditExpenseModal}
                      sx={{
                        color: "#00458b",
                        ":hover": {
                          background: "#f0f0f0",
                        },
                      }}
                      secondaryAction={
                        <IconButton
                          edge="end"
                          aria-label="delete"
                          onClick={(event) => {
                            event.stopPropagation();
                            deleteExpense();
                          }}
                          onMouseOver={() => setHovered(true)}
                          onMouseOut={() => setHovered(false)}
                          sx={{ ":hover": { backgroundColor: "transparent" } }}
                        >
                          {hovered ? <DeleteOutlineIcon /> : <DeleteIcon />}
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
                  );
                })}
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
            )}
          </Collapse>
        </Box>
      </Box>

      {/* Modals */}
      <CreateExpence open={createExpenseOpen} setOpen={setCreateExpenseOpen} plan_id={planId} user_id={userId} />
      <EditExpence open={editExpenseOpen} setOpen={setEditExpenseOpen} />
    </>
  );
};

export default BudgetOverview;
