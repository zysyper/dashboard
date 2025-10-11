import { useState } from "react";
import {
  Box,
  Button,
  MenuItem,
  Stack,
  TextField,
  Snackbar,
  Alert,
} from "@mui/material";
import { useForm } from "react-hook-form";
import Header from "../../components/header";

// Role options for dropdown
const roles = [
  { value: "User", label: "User" },
  { value: "Manager", label: "Manager" },
  { value: "Admin", label: "Admin" },
];

export default function Profile() {
  // React Hook Form setup
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  // Snackbar state
  const [openSnack, setOpenSnack] = useState(false);

  // Submit form: log data, show snackbar, reset form
  const onSubmit = (data) => {
    console.log("Submitted ✅", data);
    setOpenSnack(true);
    reset();
  };


  // Close Snackbar
  const handleClose = (_, reason) => {
    if (reason === "clickaway") return;
    setOpenSnack(false);
  };

  return (
    <>
      <Header title='Create User' subTitle='Create a new User Profile'/>

      {/* Form container with flex layout */}
      <Box
        onSubmit={handleSubmit(onSubmit)}
        component="form"
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          margin: "auto",
          maxWidth: 1200,
        }}
      >
        {/* First & Last Name */}
        <Stack direction="row" spacing={1}>
          <TextField
            label="First Name"
            variant="filled"
            fullWidth
            error={!!errors.firstName}
            helperText={errors.firstName && "Required && min 3 chars"}
            {...register("firstName", { required: true, minLength: 3 })}
          />
          <TextField
            label="Last Name"
            variant="filled"
            fullWidth
            error={!!errors.lastName}
            helperText={errors.lastName && "Required && min 3 chars"}
            {...register("lastName", { required: true, minLength: 3 })}
          />
        </Stack>

        {/* Email field with validation */}
        <TextField
          variant="filled"
          label="Email"
          fullWidth
          error={!!errors.email}
          helperText={errors.email ? errors.email.message : null}
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,63}$/,
              message: "Invalid email format",
            },
          })}
        />

        {/* Contact number with validation */}
        <TextField
          variant="filled"
          label="Contact Number"
          fullWidth
          error={!!errors.phone}
          helperText={errors.phone ? "Must be 10–15 digits" : null}
          {...register("phone", {
            required: true,
            pattern: /^[0-9]{10,15}$/,
          })}
        />

        {/* Address 1 */}
        <TextField
          variant="filled"
          label="Address 1"
          fullWidth
          error={!!errors.address1}
          helperText={errors.address1 && "Required"}
          {...register("address1", { required: true })}
        />

        {/* Address 2 (optional) */}
        <TextField
          variant="filled"
          label="Address 2"
          fullWidth
          {...register("address2")}
        />

        {/* Role dropdown */}
        <TextField
          select
          label="Role"
          defaultValue="User"
          variant="filled"
          fullWidth
          error={!!errors.role}
          helperText={errors.role && "Please select a role"}
          {...register("role", { required: true })}
        >
          {roles.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>

        {/* Submit button */}
        <Button variant="contained" type="submit" sx={{ alignSelf: "end" }}>
          Create New User
        </Button>
      </Box>

      {/* Snackbar notification */}
      <Snackbar
        open={openSnack}
        autoHideDuration={2500}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert onClose={handleClose} severity="success" variant="filled">
          User created successfully
        </Alert>
      </Snackbar>
    </>
  );
}
