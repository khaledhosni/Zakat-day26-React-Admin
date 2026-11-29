import { useState, type FormEvent } from "react";
import {
  Alert,
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { Visibility, VisibilityOff, Storefront } from "@mui/icons-material";
import { Link } from "react-router-dom";
import type { RegisterDto } from "../model/auth.model";
export function AuthForm({
  mode,
  pending,
  error,
  submit,
}: {
  mode: "login" | "register";
  pending: boolean;
  error?: string;
  submit: (values: RegisterDto) => void;
}) {
  const registration = mode === "register";
  const [visible, setVisible] = useState(false);
  function handle(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const f = new FormData(event.currentTarget);
    submit({
      name: String(f.get("name") || "").trim(),
      email: String(f.get("email")).trim(),
      password: String(f.get("password")),
    });
  }
  return (
    <main className="min-h-screen grid lg:grid-cols-2 bg-slate-50">
      <section className="hidden lg:flex flex-col justify-between p-14 bg-slate-950 text-white">
        <div className="flex items-center gap-3 font-semibold text-xl">
          <Storefront /> Commerce / Admin
        </div>
        <div>
          <p className="text-indigo-300 uppercase tracking-widest text-sm">
            Commerce workspace
          </p>
          <h1 className="text-5xl font-semibold leading-tight mt-5">
            Manage your store.
            <br />
            Make better decisions.
          </h1>
          <p className="mt-6 text-slate-400 max-w-md">
            One workspace for your products, orders, customers and inventory.
          </p>
        </div>
        <p className="text-sm text-slate-400">Secure administration portal</p>
      </section>
      <section className="flex items-center justify-center p-6">
        <Paper
          elevation={0}
          className="w-full max-w-md p-8 border border-slate-200"
          sx={{ borderRadius: 4 }}
        >
          <div className="mb-6">
            <Typography variant="overline" color="primary">
              Commerce admin
            </Typography>
            <Typography variant="h4" fontWeight={700}>
              {registration ? "Create account" : "Welcome back"}
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>
              {registration
                ? "Register a customer account."
                : "Sign in with your administrator credentials."}
            </Typography>
          </div>
          {registration && (
            <Alert severity="info" sx={{ mb: 2 }}>
              Public registration does not grant admin access.
            </Alert>
          )}
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
          <form onSubmit={handle} className="flex flex-col gap-4">
            {registration && (
              <TextField
                label="Full name"
                name="name"
                required
                autoComplete="name"
                slotProps={{ htmlInput: { minLength: 2, maxLength: 100 } }}
              />
            )}
            <TextField
              label="Email address"
              name="email"
              type="email"
              required
              autoComplete="email"
              slotProps={{ htmlInput: { maxLength: 254 } }}
            />
            <TextField
              label="Password"
              name="password"
              type={visible ? "text" : "password"}
              required
              autoComplete={registration ? "new-password" : "current-password"}
              slotProps={{
                htmlInput: { minLength: 8, maxLength: 128 },
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label={visible ? "Hide password" : "Show password"}
                        onClick={() => setVisible(!visible)}
                      >
                        {visible ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={pending}
              startIcon={pending ? <CircularProgress size={18} /> : undefined}
            >
              {registration ? "Create account" : "Sign in"}
            </Button>
          </form>
          <p className="mt-6 text-sm text-slate-600">
            {registration ? "Already registered?" : "Need a customer account?"}{" "}
            <Link
              className="font-semibold text-indigo-700"
              to={registration ? "/login" : "/register"}
            >
              {registration ? "Sign in" : "Register"}
            </Link>
          </p>
        </Paper>
      </section>
    </main>
  );
}
