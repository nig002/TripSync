import { buttonTheme } from "../../themes/customTheme";
import CreateExpence from "../CreateExpense/CreateExpense";
import EditExpence from "../EditExpense/EditExpense";
import { userService } from "../../utils/userService";

import React, { useEffect, useState } from "react";
import axios from "axios";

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
  MuiMediaQueryListListener,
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
  id: number;
  name: string;
  description: string;
  cost: number;
  owner: number;
  split: boolean;
  plan: number;
}

interface BudgetOverviewProps {
  planId: number;
}

const BudgetOverview: React.FC<BudgetOverviewProps> = ({ planId }) => {
  const [createExpenseOpen, setCreateExpenseOpen] = React.useState(false);
  const [editExpenseOpen, setEditExpenseOpen] = React.useState(false);
  const [expenses, setExpenses] = React.useState<Expense[]>([]);
  const [curr_expense, setCurrentExpenseId] = React.useState<Expense | null>(
    null
  );
  const [expensesOpen, setExpensesOpen] = React.useState(true);

  const [hoveredIndex, setHoveredIndex] = React.useState<Number | null>(null);

  const [totalCost, setTotalCost] = React.useState(0);

  const [userId, setCurrentUserId] = useState<number | null>(null);
  const [totalMembers, setGroupMembers] = useState<number>(0);

  const fetchGroupMembers = async () => {
    try {
      const response = await axios.get(`/MemberInfoByPlanID/${planId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      setGroupMembers(response.data.members.length);
    } catch (error) {
      console.error("Failed to fetch group members:", error);
    }
  };

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const data = await userService.getUserData();
        setCurrentUserId(data.user.user_id);
      } catch (error) {
        // Handle error
      }
    };

    fetchUserData();
  }, []);

  useEffect(() => {
    fetchGroupMembers();
  }, []);

  useEffect(() => {
    const total = expenses.reduce((sum, expense) => {
      const cost = expense.split ? expense.cost / totalMembers : expense.cost;
      return sum + cost;
    }, 0);
    const roundedTotalCost = Math.round(total);
    setTotalCost(roundedTotalCost);
  }, [expenses]);

  const openCreateExpenseModal = () => {
    setCreateExpenseOpen(true);
  };

  const openEditExpenseModal = () => {
    setEditExpenseOpen(true);
  };

  const deleteExpense = async (id: number) => {
    try {
      const response = await axios.delete(`/delete-expense/${id}/`);
      if (response.status >= 200 && response.status < 300) {
        fetchExpenses();
      } else {
        console.error("Failed to delete expense");
      }
    } catch (error) {
      console.error("Failed to delete expense", error);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, [planId]); // Dependency on planId to refetch when it changes


  const fetchExpenses = async () => {
    try {
      const response = await axios.get(`/expenses/${planId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      setExpenses(response.data);
    } catch (error) {
      console.error("Failed to fetch expenses:", error);
    }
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
          <Typography variant="h4">kr {totalCost}</Typography>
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
                {expenses.map((expense, index) => (
                  // const [hovered, setHovered] = React.useState(false);

                  // return (
                  <ListItem
                    key={index}
                    onClick={() => {
                      setCurrentExpenseId(expense);
                      openEditExpenseModal();
                    }}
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
                          deleteExpense(expense.id);
                        }}
                        onMouseOver={() => setHoveredIndex(index)}
                        onMouseOut={() => setHoveredIndex(null)}
                        sx={{ ":hover": { backgroundColor: "transparent" } }}
                      >
                        {hoveredIndex === index ? (
                          <DeleteOutlineIcon />
                        ) : (
                          <DeleteIcon />
                        )}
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
                    <ListItemText
                      primary={expense.split ? "Split" : ""}
                      secondary={
                        expense.split
                          ? expense.cost + " / " + totalMembers + " ="
                          : ""
                      }
                    />
                    <Typography variant="body1" align="right">
                      {expense.split
                        ? "kr " + expense.cost / totalMembers
                        : `kr ${expense.cost}`}
                    </Typography>
                  </ListItem>
                  // );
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
            )}
          </Collapse>
        </Box>
      </Box>

      {/* Modals */}
      <CreateExpence
        open={createExpenseOpen}
        setOpen={setCreateExpenseOpen}
        plan_id={planId}
        user_id={userId}
        refreshExpenseList={fetchExpenses}
      />
      <EditExpence
        open={editExpenseOpen}
        setOpen={setEditExpenseOpen}
        curr_expense={curr_expense}
        refreshExpenseList={fetchExpenses}
      />
    </>
  );
};

export default BudgetOverview;
