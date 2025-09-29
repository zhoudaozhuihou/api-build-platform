import { createTheme } from '@material-ui/core/styles';

// 专业蓝色配色方案
export const colorPalette = {
  // 主色调：蓝色系
  primary: {
    main: '#1976d2',     // 主蓝色 (专业、信任)
    light: '#42a5f5',    // 浅蓝色
    dark: '#0d47a1',     // 深蓝色
    lighter: '#e3f2fd',  // 更浅的蓝色
    transparent: 'rgba(25, 118, 210, 0.1)', // 半透明蓝色
  },
  // 辅助色
  secondary: {
    main: '#7986cb',     // 辅助紫色
    light: '#9fa8da',    // 浅紫色
    dark: '#455a64',     // 深紫色
  },
  // 中性色
  neutral: {
    main: '#263238',     // 主中性色(深灰蓝)
    light: '#455a64',    // 浅中性色
    dark: '#121212',     // 深中性色
    grey: '#607d8b',     // 灰色
    lightGrey: '#b0bec5', // 浅灰色
    ultraLight: '#f5f7fa', // 超浅灰色
  },
  white: {
    main: '#ffffff',     // 主白色
    off: '#f8f9fa',      // 灰白色
    dark: '#e0e0e0',     // 暗白色
    paper: '#ffffff',    // 纸色
  },
  // 功能色
  success: {
    main: '#4caf50',     // 成功绿色
    light: '#81c784',    // 浅成功色
    dark: '#2e7d32',     // 深成功色
  },
  warning: {
    main: '#ff9800',     // 警告橙色
    light: '#ffb74d',    // 浅警告色
    dark: '#f57c00',     // 深警告色
  },
  error: {
    main: '#f44336',     // 错误红色
    light: '#ef5350',    // 浅错误色
    dark: '#d32f2f',     // 深错误色
  },
  info: {
    main: '#2196f3',     // 信息蓝色
    light: '#64b5f6',    // 浅信息色
    dark: '#1976d2',     // 深信息色
  },
  // 黑色系
  black: {
    main: '#000000',     // 纯黑色
    light: '#212121',    // 浅黑色
    dark: '#000000',     // 深黑色
  },
  // 红色系
  red: {
    main: '#f44336',     // 主红色
    light: '#ef5350',    // 浅红色
    dark: '#d32f2f',     // 深红色
  },
};

// 暗色模式主题
export const darkTheme = createTheme({
  palette: {
    type: 'dark',
    primary: {
      main: colorPalette.primary.main,
      light: colorPalette.primary.light,
      dark: colorPalette.primary.dark,
      contrastText: colorPalette.white.main,
    },
    secondary: {
      main: colorPalette.secondary.main,
      light: colorPalette.secondary.light,
      dark: colorPalette.secondary.dark,
      contrastText: colorPalette.white.main,
    },
    error: {
      main: colorPalette.error.main,
    },
    warning: {
      main: colorPalette.warning.main,
    },
    info: {
      main: colorPalette.info.main,
    },
    success: {
      main: colorPalette.success.main,
    },
    background: {
      default: colorPalette.neutral.dark,
      paper: colorPalette.neutral.main,
    },
    text: {
      primary: colorPalette.white.main,
      secondary: colorPalette.white.dark,
      disabled: colorPalette.neutral.lightGrey,
    },
    divider: colorPalette.neutral.grey,
  },
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"',
    ].join(','),
    h1: {
      fontWeight: 600,
    },
    h2: {
      fontWeight: 600,
    },
    h3: {
      fontWeight: 500,
    },
    h4: {
      fontWeight: 500,
    },
    h5: {
      fontWeight: 500,
    },
    h6: {
      fontWeight: 500,
    },
    button: {
      fontWeight: 500,
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 12,
  },
  overrides: {
    MuiCssBaseline: {
      '@global': {
        body: {
          backgroundColor: colorPalette.black.main,
        },
      },
    },
    MuiButton: {
      root: {
        borderRadius: 24,
        padding: '8px 24px',
      },
      contained: {
        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.25)',
        '&:hover': {
          boxShadow: '0 6px 15px rgba(0, 0, 0, 0.35)',
        },
      },
      containedPrimary: {
        background: `linear-gradient(45deg, ${colorPalette.red.dark} 0%, ${colorPalette.red.main} 100%)`,
        '&:hover': {
          background: `linear-gradient(45deg, ${colorPalette.red.main} 0%, ${colorPalette.red.light} 100%)`,
        },
      },
      outlined: {
        borderWidth: '1px',
      },
      outlinedPrimary: {
        borderColor: colorPalette.red.main,
        '&:hover': {
          backgroundColor: `${colorPalette.red.main}15`,
        },
      },
    },
    MuiPaper: {
      rounded: {
        borderRadius: 12,
      },
      elevation1: {
        boxShadow: '0 3px 10px rgba(0, 0, 0, 0.2)',
      },
      elevation2: {
        boxShadow: '0 5px 15px rgba(0, 0, 0, 0.2)',
      },
      elevation3: {
        boxShadow: '0 7px 20px rgba(0, 0, 0, 0.25)',
      },
      elevation4: {
        boxShadow: '0 9px 25px rgba(0, 0, 0, 0.3)',
      },
      elevation6: {
        boxShadow: '0 12px 30px rgba(0, 0, 0, 0.35)',
      },
    },
    MuiTableCell: {
      root: {
        borderBottom: `1px solid ${colorPalette.black.light}`,
      },
      head: {
        fontWeight: 600,
      },
    },
    MuiChip: {
      root: {
        borderRadius: 12,
      },
    },
    MuiTextField: {
      root: {
        '& .MuiOutlinedInput-root': {
          borderRadius: 12,
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: colorPalette.red.main,
            borderWidth: 2,
          },
        },
        '& .MuiInputLabel-outlined.Mui-focused': {
          color: colorPalette.red.main,
        },
      },
    },
    MuiSelect: {
      outlined: {
        borderRadius: 12,
      },
    },
    MuiAppBar: {
      colorPrimary: {
        backgroundColor: colorPalette.black.dark,
      },
    },
    MuiDrawer: {
      paper: {
        backgroundColor: colorPalette.black.dark,
      },
    },
  },
});

// 亮色模式主题
export const lightTheme = createTheme({
  palette: {
    type: 'light',
    primary: {
      main: colorPalette.primary.main,
      light: colorPalette.primary.light,
      dark: colorPalette.primary.dark,
      contrastText: colorPalette.white.main,
    },
    secondary: {
      main: colorPalette.secondary.main,
      light: colorPalette.secondary.light,
      dark: colorPalette.secondary.dark,
      contrastText: colorPalette.white.main,
    },
    error: {
      main: colorPalette.error.main,
    },
    warning: {
      main: colorPalette.warning.main,
    },
    info: {
      main: colorPalette.info.main,
    },
    success: {
      main: colorPalette.success.main,
    },
    background: {
      default: colorPalette.white.off,
      paper: colorPalette.white.main,
    },
    text: {
      primary: colorPalette.neutral.main,
      secondary: colorPalette.neutral.light,
      disabled: colorPalette.neutral.lightGrey,
    },
    divider: colorPalette.white.dark,
  },
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"',
    ].join(','),
    h1: {
      fontWeight: 600,
    },
    h2: {
      fontWeight: 600,
    },
    h3: {
      fontWeight: 500,
    },
    h4: {
      fontWeight: 500,
    },
    h5: {
      fontWeight: 500,
    },
    h6: {
      fontWeight: 500,
    },
    button: {
      fontWeight: 500,
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 12,
  },
  overrides: {
    MuiCssBaseline: {
      '@global': {
        body: {
          backgroundColor: colorPalette.white.off,
          fontFamily: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'].join(','),
        },
        a: {
          color: colorPalette.primary.main,
          textDecoration: 'none',
          '&:hover': {
            textDecoration: 'underline',
          },
        },
      },
    },
    MuiButton: {
      root: {
        borderRadius: 24,
        padding: '8px 24px',
        fontWeight: 500,
        transition: 'all 0.3s ease',
      },
      contained: {
        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.15)',
        '&:hover': {
          boxShadow: '0 6px 15px rgba(0, 0, 0, 0.2)',
          transform: 'translateY(-1px)',
        },
        '&:active': {
          transform: 'translateY(0)',
        },
      },
      containedPrimary: {
        background: `linear-gradient(45deg, ${colorPalette.primary.dark} 0%, ${colorPalette.primary.main} 100%)`,
        '&:hover': {
          background: `linear-gradient(45deg, ${colorPalette.primary.main} 0%, ${colorPalette.primary.light} 100%)`,
        },
      },
      outlined: {
        borderWidth: '1px',
      },
      outlinedPrimary: {
        borderColor: colorPalette.primary.main,
        '&:hover': {
          backgroundColor: `${colorPalette.primary.main}15`,
          borderColor: colorPalette.primary.light,
        },
      },
    },
    MuiPaper: {
      rounded: {
        borderRadius: 12,
      },
      elevation1: {
        boxShadow: '0 3px 10px rgba(0, 0, 0, 0.1)',
      },
      elevation2: {
        boxShadow: '0 5px 15px rgba(0, 0, 0, 0.1)',
      },
      elevation3: {
        boxShadow: '0 7px 20px rgba(0, 0, 0, 0.15)',
      },
      elevation4: {
        boxShadow: '0 9px 25px rgba(0, 0, 0, 0.15)',
      },
      elevation6: {
        boxShadow: '0 12px 30px rgba(0, 0, 0, 0.2)',
      },
    },
    MuiTableCell: {
      root: {
        borderBottom: `1px solid ${colorPalette.white.dark}`,
      },
      head: {
        fontWeight: 600,
      },
    },
    MuiChip: {
      root: {
        borderRadius: 12,
      },
    },
    MuiTextField: {
      root: {
        '& .MuiOutlinedInput-root': {
          borderRadius: 12,
          transition: 'all 0.3s ease',
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: colorPalette.primary.main,
            borderWidth: 2,
            boxShadow: '0 0 0 3px rgba(25, 118, 210, 0.1)',
          },
        },
        '& .MuiInputLabel-outlined.Mui-focused': {
          color: colorPalette.primary.main,
        },
      },
    },
    MuiSelect: {
      outlined: {
        borderRadius: 12,
      },
    },
    MuiAppBar: {
      colorPrimary: {
        backgroundColor: colorPalette.primary.main,
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      },
    },
    MuiDrawer: {
      paper: {
        backgroundColor: colorPalette.white.main,
        boxShadow: '2px 0 8px rgba(0, 0, 0, 0.08)',
      },
    }
  },
});

export default {
  lightTheme,
  darkTheme,
  colorPalette
};