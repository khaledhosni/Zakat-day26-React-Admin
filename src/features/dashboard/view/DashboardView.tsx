import {
  Alert,
  Button,
  Chip,
  LinearProgress,
  Paper,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import {
  PeopleOutline,
  Inventory2Outlined,
  ShoppingBagOutlined,
  PaymentsOutlined,
  Refresh,
} from "@mui/icons-material";
import type { DashboardSummary } from "../model/dashboard.model";
const money = (v: string | number) =>
  new Intl.NumberFormat("en-EG", { style: "currency", currency: "EGP" }).format(
    Number(v),
  );
export function DashboardView({
  data,
  from,
  setFrom,
  loading,
  fetching,
  error,
  refresh,
}: {
  data?: DashboardSummary;
  from: string;
  setFrom: (v: string) => void;
  loading: boolean;
  fetching: boolean;
  error?: string;
  refresh: () => void;
}) {
  const stats = [
    { label: "Customers", value: data?.customers, Icon: PeopleOutline },
    {
      label: "Active products",
      value: data?.products,
      Icon: Inventory2Outlined,
    },
    { label: "Orders", value: data?.orders, Icon: ShoppingBagOutlined },
    {
      label: "Delivered revenue",
      value: data ? money(data.deliveredRevenue) : undefined,
      Icon: PaymentsOutlined,
    },
  ];
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Typography variant="overline" color="text.secondary">
            Overview / Dashboard
          </Typography>
          <Typography variant="h4" fontWeight={700}>
            Store performance
          </Typography>
          <Typography color="text.secondary">
            Live metrics from your commerce API.
          </Typography>
        </div>
        <div className="flex flex-wrap gap-2">
          <TextField
            size="small"
            type="date"
            label="Orders from"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <Button onClick={() => setFrom("")}>Clear</Button>
          <Button
            variant="outlined"
            startIcon={<Refresh />}
            onClick={refresh}
            disabled={fetching}
          >
            Refresh
          </Button>
        </div>
      </div>
      {fetching && <LinearProgress />}
      {error && (
        <Alert
          severity="error"
          action={<Button onClick={refresh}>Retry</Button>}
        >
          {error}
        </Alert>
      )}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, Icon }) => (
          <Paper key={label} variant="outlined" className="p-5">
            <div className="flex justify-between items-center">
              <Typography color="text.secondary" variant="body2">
                {label}
              </Typography>
              <span className="bg-indigo-50 text-indigo-700 p-2 rounded-lg">
                <Icon fontSize="small" />
              </span>
            </div>
            <Typography
              variant="h5"
              fontWeight={700}
              sx={{ mt: 2, overflowWrap: "anywhere" }}
            >
              {loading ? <Skeleton /> : (value ?? "—")}
            </Typography>
          </Paper>
        ))}
      </div>
      <div className="grid gap-4 xl:grid-cols-[1fr_1.4fr]">
        <Paper variant="outlined" className="p-5">
          <Typography variant="h6" fontWeight={700}>
            Order status
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Distribution for selected dates
          </Typography>
          <div className="mt-6 space-y-5">
            {loading ? (
              <Skeleton height={130} />
            ) : (
              data?.statuses.map((s) => (
                <div key={s.status}>
                  <div className="flex justify-between text-sm mb-2">
                    <span>{s.status}</span>
                    <strong>{s._count._all}</strong>
                  </div>
                  <LinearProgress
                    variant="determinate"
                    value={
                      data.orders
                        ? Math.min(100, (s._count._all / data.orders) * 100)
                        : 0
                    }
                    sx={{ height: 9, borderRadius: 8 }}
                  />
                </div>
              ))
            )}
            {data?.statuses.length === 0 && (
              <Typography color="text.secondary">
                No orders in this period.
              </Typography>
            )}
          </div>
        </Paper>
        <Paper variant="outlined" className="p-5 min-w-0">
          <Typography variant="h6" fontWeight={700}>
            Low stock
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Active products with 10 units or fewer
          </Typography>
          <TableContainer sx={{ mt: 2 }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Product</TableCell>
                  <TableCell>SKU</TableCell>
                  <TableCell align="right">Stock</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data?.lowStock.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell>{p.name}</TableCell>
                    <TableCell>{p.sku}</TableCell>
                    <TableCell align="right">
                      <Chip
                        size="small"
                        label={p.stock}
                        color={p.stock === 0 ? "error" : "warning"}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          {loading && <Skeleton height={100} />}
          {data?.lowStock.length === 0 && (
            <Typography sx={{ p: 2 }} color="text.secondary">
              No low-stock products.
            </Typography>
          )}
        </Paper>
      </div>
      <Typography variant="caption" color="text.secondary">
        Date filter applies to orders and delivered revenue. Customer, product
        and inventory counts are current totals.
      </Typography>
    </div>
  );
}
