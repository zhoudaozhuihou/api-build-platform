import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { useHistory } from 'react-router-dom';

const useStyles = makeStyles((theme) => ({
    '@keyframes fadeIn': {
      from: { opacity: 0, transform: 'translateY(20px)' },
      to: { opacity: 1, transform: 'translateY(0)' }
    },
    '@keyframes slideIn': {
      from: { transform: 'translateX(-30px)', opacity: 0 },
      to: { transform: 'translateX(0)', opacity: 1 }
    },
    '@keyframes pulse': {
      '0%': { transform: 'scale(1)' },
      '50%': { transform: 'scale(1.05)' },
      '100%': { transform: 'scale(1)' }
    },
    hero: {
      position: 'relative',
      height: '65vh', // Increased height for more impact
      minHeight: 500,
      // Updated background gradient for a more vibrant look
      backgroundImage: 'linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      color: 'white',
      textAlign: 'center',
      padding: theme.spacing(4),
      overflow: 'hidden',
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        // Subtle pattern overlay
        backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\"100\" height=\"100\" viewBox=\"0 0 100 100\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cpath d=\"M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z\" fill=\"%23ffffff\" fill-opacity=\"0.05\" fill-rule=\"evenodd\"/%3E%3C/svg%3E")',
        opacity: 0.8,
        zIndex: 0
      },
      '&::after': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.2)', // Slightly darker overlay
        zIndex: 0
      }
    },
    heroContent: {
      position: 'relative',
      zIndex: 1,
      animation: '$fadeIn 0.8s ease-out',
      width: '100%',
      maxWidth: 1200,
      padding: theme.spacing(0, 2), // Added horizontal padding
    },
    heroTitle: {
      textShadow: '0 4px 8px rgba(0,0,0,0.5)', // Stronger shadow
      fontWeight: 800, // Bolder font
      marginBottom: theme.spacing(2.5),
      fontSize: '3.5rem', // Larger font size
      [theme.breakpoints.down('sm')]: {
        fontSize: '2.5rem',
      },
      animation: '$slideIn 0.6s ease-out'
    },
    fadeInTitle: {
      animation: '$fadeInUp 1s ease-out',
    },
    fadeInSubtitle: {
      animation: '$fadeInUp 1s ease-out 0.5s both',
    },
    '@keyframes fadeInUp': {
       '0%': {
         opacity: 0,
         transform: 'translateY(30px)',
       },
       '100%': {
         opacity: 1,
         transform: 'translateY(0)',
       },
     },
     zoomIn: {
       animation: '$zoomInScale 0.5s ease-out 1s both',
     },
     cardZoomIn: {
       animation: '$zoomInScale 0.6s ease-out both',
     },
     '@keyframes zoomInScale': {
       '0%': {
         opacity: 0,
         transform: 'scale(0.3)',
       },
       '50%': {
         opacity: 1,
       },
       '100%': {
         opacity: 1,
         transform: 'scale(1)',
       },
     },
    heroSubtitle: {
      textShadow: '0 3px 6px rgba(0,0,0,0.4)',
      opacity: 0.95,
      marginBottom: theme.spacing(5),
      fontSize: '1.3rem', // Larger font size
      [theme.breakpoints.down('sm')]: {
        fontSize: '1rem',
      },
      animation: '$slideIn 0.6s ease-out 0.2s',
      animationFillMode: 'both'
    },
    searchContainer: {
      width: '100%',
      maxWidth: 700,
      margin: '0 auto',
      animation: '$fadeIn 0.8s ease-out 0.4s',
      animationFillMode: 'both',
      '& .MuiOutlinedInput-root': {
        borderRadius: 50, // Pill shape
        paddingRight: theme.spacing(1),
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
        transition: 'all 0.3s ease',
        '&:hover': {
          boxShadow: '0 12px 30px rgba(0,0,0,0.15)',
        },
        '&.Mui-focused': {
          boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
          backgroundColor: 'white',
        }
      },
      '& .MuiOutlinedInput-notchedOutline': {
        border: 'none',
      },
      '& .MuiInputBase-input': {
        padding: theme.spacing(1.5, 2),
      }
    },
    searchField: {
      display: 'flex',
      alignItems: 'center',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderRadius: 50,
      padding: theme.spacing(0.5, 1, 0.5, 2),
      boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
      backdropFilter: 'blur(10px)',
      transition: 'all 0.3s ease',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      '&:hover': {
        backgroundColor: 'rgba(255, 255, 255, 0.98)',
        boxShadow: '0 12px 30px rgba(0,0,0,0.15)',
        transform: 'translateY(-2px)',
      },
      '&:focus-within': {
        backgroundColor: 'white',
        boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
        border: `1px solid ${theme.palette.primary.main}`,
      },
      '& .MuiTextField-root': {
        flex: 1,
        '& .MuiInputBase-root': {
          border: 'none',
          '&:before, &:after': {
            display: 'none',
          },
        },
        '& .MuiInputBase-input': {
          padding: theme.spacing(1.5, 2),
          fontSize: '1rem',
          color: theme.palette.text.primary,
          '&::placeholder': {
            color: theme.palette.text.secondary,
            opacity: 0.7,
          },
        },
      },
      '& .MuiInputAdornment-root': {
        marginLeft: theme.spacing(1),
        '& .MuiSvgIcon-root': {
          color: theme.palette.primary.main,
          fontSize: '1.5rem',
        },
      },
    },
    searchButton: {
      height: 48,
      borderRadius: 50,
      minWidth: 120,
      marginLeft: theme.spacing(1),
      boxShadow: '0 6px 18px rgba(37, 117, 252, 0.3)',
      transition: 'all 0.3s ease',
      fontWeight: 600,
      fontSize: '0.95rem',
      textTransform: 'none',
      background: 'linear-gradient(45deg, #2575fc 30%, #6a11cb 90%)',
      color: 'white',
      padding: theme.spacing(1.5, 3),
      '&:hover': {
        transform: 'translateY(-3px)',
        boxShadow: '0 8px 25px rgba(37, 117, 252, 0.4)',
        background: 'linear-gradient(45deg, #2575fc 40%, #6a11cb 100%)',
      }
    },
    featureSection: {
      padding: theme.spacing(10, 0), // Adjusted padding
      backgroundColor: '#ffffff', // White background
    },
    sectionTitle: {
      textAlign: 'center',
      fontWeight: 700,
      marginBottom: theme.spacing(8),
      color: theme.palette.grey[900], // Darker text
      fontSize: '2.5rem', // Larger title
      [theme.breakpoints.down('sm')]: {
        fontSize: '2rem',
      },
    },
    featureGrid: {
      marginTop: theme.spacing(4),
    },
    card: {
      cursor: 'pointer',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      borderRadius: theme.shape.borderRadius * 2.5, // More rounded corners
      overflow: 'hidden',
      boxShadow: '0 6px 20px rgba(0,0,0,0.08)', // Softer shadow
      transition: 'all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)',
      border: '1px solid rgba(0,0,0,0.05)', // Subtle border
      '&:hover': {
        transform: 'translateY(-10px) scale(1.02)', // More pronounced lift and slight scale
        boxShadow: '0 20px 40px rgba(0,0,0,0.15)', // Stronger shadow on hover
        borderColor: theme.palette.primary.main, // Highlight border on hover
      }
    },
    primaryCard: {
      border: `1px solid ${theme.palette.primary.main}`,
      boxShadow: '0 10px 30px rgba(37, 117, 252, 0.15)',
      '&:hover': {
        boxShadow: '0 20px 45px rgba(37, 117, 252, 0.25)',
      }
    },
    cardIcon: {
      fontSize: 55, // Larger icons
      color: theme.palette.primary.main,
      marginBottom: theme.spacing(2),
    },
    cardTitle: {
      fontWeight: 700,
      color: theme.palette.grey[800],
      marginBottom: theme.spacing(1.5),
      fontSize: '1.3rem',
    },
    cardDescription: {
      color: theme.palette.text.secondary,
      flexGrow: 1,
      fontSize: '0.95rem',
      lineHeight: 1.6,
    },
    cardButton: {
      fontWeight: 600,
      textTransform: 'none',
      marginTop: theme.spacing(2),
      color: theme.palette.primary.main,
      '&:hover': {
        backgroundColor: 'rgba(37, 117, 252, 0.05)',
      }
    },
    workflowSection: {
      padding: theme.spacing(10, 0),
      background: '#f0f2f5', // Light grey background
      position: 'relative',
      overflow: 'hidden',
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\"80\" height=\"80\" viewBox=\"0 0 80 80\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%239C92AC\" fill-opacity=\"0.1\"%3E%3Cpath d=\"M50 50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10-10-4.477-10-10zm-40 0c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10-10-4.477-10-10zm40 20c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10-10-4.477-10-10zm-40 0c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10-10-4.477-10-10zm-30-30c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10-10-4.477-10-10zm60 0c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10-10-4.477-10-10zm-30-30c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10-10-4.477-10-10zm0 60c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10-10-4.477-10-10zM30 20c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10-10-4.477-10-10z\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
        zIndex: 0,
        opacity: 0.3,
      }
    },
    workflowStepper: {
      background: 'transparent',
      padding: theme.spacing(3, 0),
    },
    stepLabel: {
      '& .MuiStepLabel-label': {
        fontWeight: 700,
        fontSize: '1.2rem',
        color: theme.palette.primary.dark,
        [theme.breakpoints.down('sm')]: {
          fontSize: '1rem',
        },
      },
      '& .MuiStepLabel-completed': {
        color: theme.palette.success.main + ' !important',
      },
      '& .MuiStepLabel-active': {
        color: theme.palette.primary.main + ' !important',
      },
    },
    stepContent: {
      borderColor: theme.palette.primary.light,
      borderLeft: `3px solid ${theme.palette.primary.light}`,
      marginLeft: 12, // Align with step icon
      paddingLeft: theme.spacing(4),
      paddingBottom: theme.spacing(4),
      paddingTop: theme.spacing(1),
      [theme.breakpoints.down('sm')]: {
        marginLeft: 6,
        paddingLeft: theme.spacing(2),
      },
    },
    stepButton: {
      borderRadius: 50,
      textTransform: 'none',
      fontWeight: 600,
      marginTop: theme.spacing(3),
      padding: theme.spacing(1, 3),
      boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
      '&:hover': {
        boxShadow: '0 6px 15px rgba(0,0,0,0.15)',
      }
    }
}));

// Custom hook for homepage functionality
const useHomePage = (props = {}) => {
  // Default config values that can be overridden by props
  const {
    title = 'API 构建与管理平台',
    subtitle = '简化API开发流程，提高业务集成效率',
    searchPlaceholder = '搜索API...',
    searchButtonText = '搜索',
    searchRedirectPath = '/catalog',
    cardButtonText = '了解详情',
    features = [],
    showWorkflow = false
  } = props;

  const styles = useStyles();
  const history = useHistory();
  const [searchTerm, setSearchTerm] = React.useState('');

  // Handle search input change
  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  // Handle search submit
  const handleSearchSubmit = (event) => {
    event.preventDefault();
    if (searchTerm.trim()) {
      // Use the configured search redirect path
      history.push(`${searchRedirectPath}?search=${encodeURIComponent(searchTerm)}`);
    }
  };

  // Navigate to feature page
  const navigateToFeature = (path) => {
    history.push(path);
  };

  // Return the UI components and handlers
  return {
    styles,
    searchTerm,
    features,
    title,
    subtitle,
    searchPlaceholder,
    searchButtonText,
    cardButtonText,
    showWorkflow,
    handleSearchChange,
    handleSearchSubmit,
    navigateToFeature
  };
};

export default useHomePage;