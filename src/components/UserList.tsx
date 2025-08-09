import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import { addUser, editUser, deleteUser } from "../store/userStore";
import { User } from "../types";
import UserFormModal from "./UserFormModal";
import {
  Button,
  IconButton,
  MenuItem,
  Paper,
  Select,
  Typography,
  SelectChangeEvent,
} from "@mui/material";
import Delete from "@mui/icons-material/Delete";
import Edit from "@mui/icons-material/Edit";

const UserList: React.FC = () => {
  const users = useSelector((state: RootState) => state.users.users);
  const dispatch = useDispatch();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [cityFilter, setCityFilter] = useState<string>("all");

  const handleAddClick = () => {
    setEditingUser(null);
    setModalOpen(true);
  };

  const handleSave = (user: User) => {
    editingUser ? dispatch(editUser(user)) : dispatch(addUser(user));
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setModalOpen(true);
  };

  const handleDelete = (id: number) => {
    dispatch(deleteUser(id));
  };

  const handleRoleFilterChange = (event: SelectChangeEvent<string>) => {
    setRoleFilter(event.target.value);
  };

  const handleCityFilterChange = (event: SelectChangeEvent<string>) => {
    setCityFilter(event.target.value);
  };

  const handleResetFilters = () => {
    setRoleFilter("all");
    setCityFilter("all");
  };

  const filteredUsers = users.filter((user) => {
    const roleMatch = roleFilter === "all" || user.role === roleFilter;
    const cityMatch = cityFilter === "all" || user.city === cityFilter;
    return roleMatch && cityMatch;
  });

  const uniqueCities = Array.from(new Set(users.map((u) => u.city)));

  return (
    <Paper style={{ padding: 20, margin: 20 }}>
      <Typography variant="h5">User Management</Typography>
      <Button
        variant="contained"
        onClick={handleAddClick}
        style={{ marginTop: 10 }}
      >
        Add User
      </Button>
      <div style={{ marginTop: 20, display: "flex", gap: 20 }}>
        <div>
          <Typography variant="subtitle1">Filter by Role:</Typography>
          <Select
            value={roleFilter}
            onChange={handleRoleFilterChange}
            displayEmpty
            style={{ marginTop: 8, minWidth: 200 }}
          >
            <MenuItem value="all">All</MenuItem>
            <MenuItem value="user">User</MenuItem>
            <MenuItem value="admin">Admin</MenuItem>
            <MenuItem value="manager">Manager</MenuItem>
          </Select>
        </div>
        <div>
          <Typography variant="subtitle1">Filter by City:</Typography>
          <Select
            value={cityFilter}
            onChange={handleCityFilterChange}
            displayEmpty
            style={{ marginTop: 8, minWidth: 200 }}
          >
            <MenuItem value="all">All</MenuItem>
            {uniqueCities.map((city) => (
              <MenuItem key={city} value={city}>
                {city}
              </MenuItem>
            ))}
          </Select>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end" }}>
          <Button color="secondary" onClick={handleResetFilters}>
            Reset Filters
          </Button>
        </div>
      </div>
      <ul style={{ marginTop: 20 }}>
        {filteredUsers.map((user) => (
          <li key={user.id}>
            <b>{user.name}</b> ({user.role}) - {user.city}
            <IconButton onClick={() => handleEdit(user)}>
              <Edit />
            </IconButton>
            <IconButton onClick={() => handleDelete(user.id)}>
              <Delete />
            </IconButton>
          </li>
        ))}
      </ul>
      <UserFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        editingUser={editingUser}
      />
    </Paper>
  );
};

export default UserList;
