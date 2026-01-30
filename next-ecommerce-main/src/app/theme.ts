'use client'
import { Sarabun } from "next/font/google"
import { createTheme } from "@mui/material/styles"

const sarabun = Sarabun({
    weight: ['300', '400', '500', '600', '700'],
    subsets: ['thai']
})

const theme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#00f5ff',
            light: '#6effff',
            dark: '#00c2cb',
        },
        secondary: {
            main: '#ff00ff',
            light: '#ff5cff',
            dark: '#c500c5',
        },
        background: {
            default: '#0a0a1a',
            paper: 'rgba(20, 20, 40, 0.8)',
        },
        text: {
            primary: '#ffffff',
            secondary: 'rgba(255, 255, 255, 0.7)',
        },
    },
    typography: {
        fontFamily: sarabun.style.fontFamily,
        h1: {
            fontWeight: 700,
            letterSpacing: '0.02em',
        },
        h2: {
            fontWeight: 600,
            letterSpacing: '0.02em',
        },
        h3: {
            fontWeight: 600,
        },
        h4: {
            fontWeight: 600,
        },
        h5: {
            fontWeight: 500,
        },
        h6: {
            fontWeight: 500,
        },
    },
    components: {
        MuiAppBar: {
            styleOverrides: {
                root: {
                    background: 'rgba(10, 10, 26, 0.7)',
                    backdropFilter: 'blur(20px)',
                    borderBottom: '1px solid rgba(0, 245, 255, 0.2)',
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: '8px',
                    textTransform: 'none',
                    fontWeight: 600,
                },
                outlined: {
                    borderColor: 'rgba(0, 245, 255, 0.5)',
                    '&:hover': {
                        borderColor: '#00f5ff',
                        backgroundColor: 'rgba(0, 245, 255, 0.1)',
                        boxShadow: '0 0 20px rgba(0, 245, 255, 0.3)',
                    },
                },
                contained: {
                    background: 'linear-gradient(135deg, #00f5ff 0%, #ff00ff 100%)',
                    '&:hover': {
                        background: 'linear-gradient(135deg, #6effff 0%, #ff5cff 100%)',
                        boxShadow: '0 0 30px rgba(0, 245, 255, 0.5)',
                    },
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                    backgroundColor: 'rgba(20, 20, 40, 0.6)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(0, 245, 255, 0.1)',
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                    backgroundColor: 'rgba(20, 20, 40, 0.6)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(0, 245, 255, 0.15)',
                    transition: 'all 0.3s ease-in-out',
                    '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: '0 20px 40px rgba(0, 245, 255, 0.2)',
                        border: '1px solid rgba(0, 245, 255, 0.4)',
                    },
                },
            },
        },
        MuiMenu: {
            styleOverrides: {
                paper: {
                    backgroundColor: 'rgba(15, 15, 35, 0.95)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(0, 245, 255, 0.2)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
                },
            },
        },
        MuiMenuItem: {
            styleOverrides: {
                root: {
                    '&:hover': {
                        backgroundColor: 'rgba(0, 245, 255, 0.1)',
                    },
                },
            },
        },
    },
})

export default theme