import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    primary: {
      main: '#1f4e79',
      dark: '#16385a',
      light: '#3d6f9c',
      contrastText: '#fffdf8',
    },
    secondary: {
      main: '#c45c26',
      dark: '#9a4318',
      light: '#d98455',
      contrastText: '#fffdf8',
    },
    background: {
      default: '#f4f1ea',
      paper: '#fffdf8',
    },
    text: {
      primary: '#1c2430',
      secondary: '#5b6573',
    },
    error: {
      main: '#9b2c2c',
    },
    success: {
      main: '#1f7a4d',
    },
  },
  typography: {
    fontFamily: '"Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif',
    h1: {
      fontSize: '1.75rem',
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontSize: '1.25rem',
      fontWeight: 700,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundImage: 'linear-gradient(180deg, #efe8d8 0%, #f4f1ea 180px)',
        },
      },
    },
    MuiAppBar: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          borderBottom: '1px solid rgba(31, 78, 121, 0.12)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 10,
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        size: 'small',
        fullWidth: true,
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 16,
        },
      },
    },
    MuiDataGrid: {
      styleOverrides: {
        root: {
          border: 'none',
          '--DataGrid-rowBorderColor': 'rgba(31, 78, 121, 0.08)',
        },
        columnHeaders: {
          backgroundColor: '#efe8d8',
        },
        columnHeaderTitle: {
          fontWeight: 700,
        },
      },
    },
  },
})

export default theme
