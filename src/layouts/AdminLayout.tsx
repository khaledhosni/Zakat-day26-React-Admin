import { useState } from "react";
import { Outlet, NavLink, useLocation } from "react-router-dom";
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  Toolbar,
  Typography,
} from "@mui/material";
import {
  DashboardOutlined,
  Inventory2Outlined,
  CategoryOutlined,
  PeopleOutline,
  ShoppingBagOutlined,
  WarehouseOutlined,
  RateReviewOutlined,
  Menu,
  Logout,
  Storefront,
} from "@mui/icons-material";
import { useAuthStore } from "../features/auth/model/auth.store";
import { useAuthViewModel } from "../features/auth/viewmodel/useAuthViewModel";
const items = [
  { label: "Dashboard", path: "/dashboard", Icon: DashboardOutlined },
  { label: "Products", path: "/products", Icon: Inventory2Outlined },
  { label: "Categories", path: "/categories", Icon: CategoryOutlined },
  { label: "Customers", path: "/customers", Icon: PeopleOutline },
  { label: "Orders", path: "/orders", Icon: ShoppingBagOutlined },
  { label: "Inventory", path: "/inventory", Icon: WarehouseOutlined },
  { label: "Reviews", path: "/reviews", Icon: RateReviewOutlined },
];
export function AdminLayout() {
  const [open, setOpen] = useState(false);
  const user = useAuthStore((s) => s.user);
  const { logout } = useAuthViewModel();
  const location = useLocation();
  const sidebar = (
    <div className="h-full flex flex-col bg-slate-950 text-slate-200 p-4">
      <div className="flex gap-3 items-center px-2 py-5">
        <div className="bg-indigo-600 rounded-xl p-2 text-white">
          <Storefront />
        </div>
        <div>
          <p className="font-semibold text-white">Commerce</p>
          <p className="text-xs text-slate-400">ADMIN WORKSPACE</p>
        </div>
      </div>
      <Divider sx={{ borderColor: "#334155", mb: 3 }} />
      <p className="text-xs text-slate-400 uppercase tracking-widest px-3 mb-3">
        Workspace
      </p>
      <nav className="space-y-1">
        {items.map(({ label, path, Icon }) => (
          <NavLink
            key={path}
            to={path}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-3 rounded-lg text-sm ${isActive ? "bg-indigo-600 text-white" : "text-slate-300 hover:bg-slate-800"}`
            }
          >
            <Icon fontSize="small" />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto p-3 text-xs text-slate-400">
        Commerce admin · Phase 1
      </div>
    </div>
  );
  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        bgcolor: "background.default",
      }}
    >
      <Box
        component="aside"
        sx={{
          display: { xs: "none", md: "block" },
          width: 248,
          flexShrink: 0,
          position: "sticky",
          top: 0,
          height: "100vh",
        }}
      >
        {sidebar}
      </Box>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        sx={{ display: { md: "none" }, "& .MuiDrawer-paper": { width: 248 } }}
      >
        {sidebar}
      </Drawer>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <AppBar
          position="sticky"
          elevation={0}
          color="inherit"
          sx={{ borderBottom: "1px solid", borderColor: "divider" }}
        >
          <Toolbar className="gap-3">
            <IconButton
              aria-label="Open navigation"
              onClick={() => setOpen(true)}
              sx={{ display: { md: "none" } }}
            >
              <Menu />
            </IconButton>
            <Typography fontWeight={600}>
              {items.find((i) => i.path === location.pathname)?.label ||
                "Workspace"}
            </Typography>
            <div className="flex-1" />
            <Avatar sx={{ bgcolor: "primary.main", width: 34, height: 34 }}>
              {user?.name?.slice(0, 1).toUpperCase()}
            </Avatar>
            <div className="hidden sm:block">
              <Typography variant="body2" fontWeight={600}>
                {user?.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Administrator
              </Typography>
            </div>
            <Button
              size="small"
              startIcon={<Logout />}
              onClick={() => logout.mutate()}
              disabled={logout.isPending}
            >
              Logout
            </Button>
          </Toolbar>
        </AppBar>
        <main className="p-4 md:p-8 max-w-[1600px] mx-auto">
          <Outlet />
        </main>
      </Box>
    </Box>
  );
}
