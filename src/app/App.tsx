// import { useEffect } from "react";
// import {
//   Alert,
//   Snackbar,
//   ThemeProvider,
//   createTheme,
//   CssBaseline,
//   StyledEngineProvider,
// } from "@mui/material";
// import { QueryClientProvider } from "@tanstack/react-query";
// import { AppRouter } from "./router";
// import { queryClient } from "../core/query/query.client";
// import { useNotice } from "../core/errors/error.store";
// import { ErrorBoundary } from "../core/errors/ErrorBoundary";
// import { restoreSession } from "../features/auth/viewmodel/useAuthViewModel";
// import { useAuthStore } from "../features/auth/model/auth.store";
// const theme = createTheme({
//   palette: {
//     primary: { main: "#4f46e5" },
//     background: { default: "#f5f7fb", paper: "#ffffff" },
//   },
//   shape: { borderRadius: 12 },
//   typography: {
//     fontFamily: "Inter, system-ui, sans-serif",
//     button: { textTransform: "none", fontWeight: 600 },
//   },
//   components: { MuiButton: { defaultProps: { disableElevation: true } } },
// });
// function Notices() {
//   const { notice, close } = useNotice();
//   return (
//     <Snackbar
//       open={!!notice}
//       autoHideDuration={6500}
//       onClose={close}
//       anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
//     >
//       {notice ? (
//         <Alert severity={notice.severity} onClose={close} variant="filled">
//           {notice.message}
//         </Alert>
//       ) : undefined}
//     </Snackbar>
//   );
// }
// export default function App() {
//   useEffect(() => {
//     void restoreSession();
//     return useAuthStore.subscribe((state, previous) => {
//       if (state.generation !== previous.generation) {
//         void queryClient.cancelQueries();
//         queryClient.removeQueries();
//       }
//     });
//   }, []);
//   return (
//     <StyledEngineProvider enableCssLayer>
//       <ThemeProvider theme={theme}>
//         <CssBaseline />
//         <ErrorBoundary>
//           <QueryClientProvider client={queryClient}>
//             <AppRouter />
//             <Notices />
//           </QueryClientProvider>
//         </ErrorBoundary>
//       </ThemeProvider>
//     </StyledEngineProvider>
//   );
// }

import { useEffect } from "react";

import {
  Alert,
  Snackbar,
  ThemeProvider,
  createTheme,
  CssBaseline,
} from "@mui/material";

import { QueryClientProvider } from "@tanstack/react-query";

import { AppRouter } from "./router";
import { queryClient } from "../core/query/query.client";
import { useNotice } from "../core/errors/error.store";
import { ErrorBoundary } from "../core/errors/ErrorBoundary";

import { restoreSession } from "../features/auth/viewmodel/useAuthViewModel";
import { useAuthStore } from "../features/auth/model/auth.store";

// ==========================================
// Material UI Global Theme
// ==========================================

const theme = createTheme({
  palette: {
    primary: {
      main: "#4f46e5",
    },

    background: {
      default: "#f5f7fb",
      paper: "#ffffff",
    },
  },

  shape: {
    borderRadius: 12,
  },

  typography: {
    fontFamily: "Inter, system-ui, sans-serif",

    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  components: {
    // Global button configuration
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
    },

    // Global TextField configuration
    MuiTextField: {
      defaultProps: {
        variant: "outlined",
        fullWidth: true,
      },
    },

    // Global input styling
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: "#ffffff",
          borderRadius: 10,

          // Default border
          "& .MuiOutlinedInput-notchedOutline": {
            borderStyle: "solid",
            borderWidth: 1,
            borderColor: "#cbd5e1",
          },

          // Hover border
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#64748b",
          },

          // Focus border
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#4f46e5",
            borderWidth: 2,
          },

          // Validation error border
          "&.Mui-error .MuiOutlinedInput-notchedOutline": {
            borderColor: "#d32f2f",
          },

          // Disabled border
          "&.Mui-disabled .MuiOutlinedInput-notchedOutline": {
            borderColor: "#e2e8f0",
          },
        },
      },
    },
  },
});

// ==========================================
// Global Notifications
// ==========================================

function Notices() {
  const { notice, close } = useNotice();

  return (
    <Snackbar
      open={!!notice}
      autoHideDuration={6500}
      onClose={close}
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "right",
      }}
    >
      {notice ? (
        <Alert severity={notice.severity} onClose={close} variant="filled">
          {notice.message}
        </Alert>
      ) : undefined}
    </Snackbar>
  );
}

// ==========================================
// Root Application
// ==========================================

export default function App() {
  useEffect(() => {
    // Restore authentication session
    void restoreSession();

    // Clear cached data when authentication changes
    return useAuthStore.subscribe((state, previous) => {
      if (state.generation !== previous.generation) {
        void queryClient.cancelQueries();
        queryClient.removeQueries();
      }
    });
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <ErrorBoundary>
        <QueryClientProvider client={queryClient}>
          <AppRouter />
          <Notices />
        </QueryClientProvider>
      </ErrorBoundary>
    </ThemeProvider>
  );
}
