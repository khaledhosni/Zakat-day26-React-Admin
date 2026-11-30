import { CustomersPage } from "../features/customers/view/CustomersPage";
import { AddCustomerPage } from "../features/customers/view/AddCustomerPage";
import { EditCustomerPage } from "../features/customers/view/EditCustomerPage";
import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import { Button, Paper, Typography } from "@mui/material";
import { ProtectedRoute, GuestRoute } from "./guards";
import {
  LoginController,
  RegisterController,
} from "../features/auth/controller/AuthController";
import { DashboardController } from "../features/dashboard/controller/DashboardController";
import { AdminLayout } from "../layouts/AdminLayout";
import ProductsPage from "../features/products/view/ProductsPage";
import AddProductPage from "../features/products/view/AddProductPage";
import EditProductPage from "../features/products/view/EditProductPage";
function Todo({ name }: { name: string }) {
  return (
    <Paper variant="outlined" className="p-8">
      <Typography variant="overline" color="primary">
        Upcoming lesson
      </Typography>
      <Typography variant="h4" fontWeight={700}>
        {name}
      </Typography>
      <Typography sx={{ mt: 2 }} color="text.secondary">
        TODO: implement this feature in the next development phase. No API calls
        are made here.
      </Typography>
      <Button component={Link} to="/dashboard" sx={{ mt: 2 }}>
        Back to dashboard
      </Button>
    </Paper>
  );
}
function StatusPage({ title }: { title: string }) {
  return (
    <main className="min-h-screen grid place-items-center">
      <div className="text-center">
        <Typography variant="h4">{title}</Typography>
        <Button component={Link} to="/" sx={{ mt: 2 }}>
          Return home
        </Button>
      </div>
    </main>
  );
}
export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginController />} />
          <Route path="/register" element={<RegisterController />} />
        </Route>
        <Route element={<ProtectedRoute roles={["ADMIN"]} />}>
          <Route element={<AdminLayout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardController />} />
            <Route path="/customers" element={<CustomersPage />} />
            <Route path="/customers/add" element={<AddCustomerPage />} />
            <Route path="/customers/:id/edit" element={<EditCustomerPage />} />
            <Route path="products" element={<ProductsPage />} />

            <Route path="products/add" element={<AddProductPage />} />

            <Route path="products/:id/edit" element={<EditProductPage />} />

            {["Products", "Categories", "Orders", "Inventory", "Reviews"].map(
              (name) => (
                <Route
                  key={name}
                  path={`/${name.toLowerCase()}`}
                  element={<Todo name={name} />}
                />
              ),
            )}
          </Route>
        </Route>
        <Route
          path="/403"
          element={<StatusPage title="403 · Access denied" />}
        />
        <Route path="*" element={<StatusPage title="404 · Page not found" />} />
      </Routes>
    </BrowserRouter>
  );
}
