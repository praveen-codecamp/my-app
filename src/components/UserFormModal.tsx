import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem,
} from "@mui/material";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import { User } from "../types";

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (user: User) => void;
  editingUser?: User | null;
}

const roles = ["user", "admin", "manager"];

const UserFormModal: React.FC<Props> = ({
  open,
  onClose,
  onSave,
  editingUser,
}) => {
  const emptyForm: User = {
    id: Date.now(),
    name: "",
    username: "",
    email: "",
    role: "user",
    phone: "",
    city: "",
  };

  const [form, setForm] = useState<User>(emptyForm);
  const [errors, setErrors] = useState<{
    email?: string;
    phone?: string;
    username?: string;
  }>({});

  const users = useSelector((state: RootState) => state.users.users);

  useEffect(() => {
    if (editingUser) {
      setForm(editingUser);
    } else {
      setForm({ ...emptyForm, id: Date.now() });
    }
    setErrors({});
  }, [editingUser, open]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors: { email?: string; phone?: string; username?: string } = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;

    if (!emailRegex.test(form.email || "")) {
      newErrors.email = "Invalid email address";
    }
    if (!phoneRegex.test(form.phone || "")) {
      newErrors.phone = "Phone must be 10 digits";
    }

    const usernameExists = users.some(
      (u) => u.username === form.username && u.id !== form.id
    );
    if (usernameExists) {
      newErrors.username = "Username already exists";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onSave(form);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{editingUser ? "Edit User" : "Add User"}</DialogTitle>
      <DialogContent>
        <TextField
          fullWidth
          margin="dense"
          name="name"
          label="Name"
          value={form.name}
          onChange={handleChange}
        />
        <TextField
          fullWidth
          margin="dense"
          name="username"
          label="Username"
          value={form.username}
          onChange={handleChange}
          error={!!errors.username}
          helperText={errors.username}
          disabled={!!editingUser}
        />
        <TextField
          fullWidth
          margin="dense"
          name="email"
          label="Email"
          value={form.email}
          onChange={handleChange}
          error={!!errors.email}
          helperText={errors.email}
        />
        <TextField
          fullWidth
          margin="dense"
          name="role"
          label="Role"
          select
          value={form.role}
          onChange={handleChange}
        >
          {roles.map((role) => (
            <MenuItem key={role} value={role}>
              {role}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          fullWidth
          margin="dense"
          name="phone"
          label="Phone"
          value={form.phone}
          onChange={handleChange}
          error={!!errors.phone}
          helperText={errors.phone}
        />
        <TextField
          fullWidth
          margin="dense"
          name="city"
          label="City"
          value={form.city}
          onChange={handleChange}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="secondary">
          Cancel
        </Button>
        <Button onClick={handleSubmit} variant="contained" color="primary">
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default UserFormModal;
