'use client'

import React, { useState } from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from '@mui/material/Typography';
import Link from "@mui/material/Link";
import NextLink from 'next/link';
import { usePathname } from "next/navigation";
import {
  Button,
  Container,
  Menu,
  MenuItem,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Collapse
} from "@mui/material";
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import MenuIcon from '@mui/icons-material/Menu';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';

// Car brands data
const carBrands = [
  { name: 'Porsche', slug: 'porsche', logo: '🏎️' },
  { name: 'BMW', slug: 'bmw', logo: '🚗' },
  { name: 'McLaren', slug: 'mclaren', logo: '🏁' },
  { name: 'Mercedes-Benz', slug: 'mercedes-benz', logo: '⭐' },
  { name: 'Toyota', slug: 'toyota', logo: '🚙' },
  { name: 'Honda', slug: 'honda', logo: '🔴' },
  { name: 'Nissan', slug: 'nissan', logo: '🎯' },
];

export default function AppHeader() {
  const pathname = usePathname();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleMobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const drawer = (
    <Box sx={{
      width: 280,
      bgcolor: 'rgba(10, 10, 26, 0.98)',
      height: '100%',
      borderRight: '1px solid rgba(0, 245, 255, 0.2)'
    }}>
      <Box sx={{ p: 3, borderBottom: '1px solid rgba(0, 245, 255, 0.2)' }}>
        <Typography
          variant="h6"
          sx={{
            fontFamily: "'Orbitron', sans-serif",
            fontWeight: 800,
            background: 'linear-gradient(135deg, #00f5ff 0%, #ff00ff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          LUXURY MOTORS
        </Typography>
      </Box>
      <List>
        <ListItem disablePadding>
          <ListItemButton
            component={NextLink}
            href="/"
            onClick={handleDrawerToggle}
            sx={{
              '&:hover': {
                bgcolor: 'rgba(0, 245, 255, 0.1)',
              }
            }}
          >
            <ListItemText
              primary="หน้าแรก"
              primaryTypographyProps={{ fontWeight: 500 }}
            />
          </ListItemButton>
        </ListItem>

        <ListItemButton onClick={handleMobileMenuToggle}>
          <ListItemText
            primary="ยี่ห้อรถ"
            primaryTypographyProps={{ fontWeight: 500 }}
          />
          {mobileMenuOpen ? <ExpandLess sx={{ color: '#00f5ff' }} /> : <ExpandMore sx={{ color: '#00f5ff' }} />}
        </ListItemButton>
        <Collapse in={mobileMenuOpen} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            {carBrands.map((brand) => (
              <ListItemButton
                key={brand.slug}
                component={NextLink}
                href={`/brand/${brand.slug}`}
                onClick={handleDrawerToggle}
                sx={{
                  pl: 4,
                  '&:hover': {
                    bgcolor: 'rgba(0, 245, 255, 0.1)',
                  }
                }}
              >
                <Box component="span" sx={{ mr: 2 }}>{brand.logo}</Box>
                <ListItemText primary={brand.name} />
              </ListItemButton>
            ))}
          </List>
        </Collapse>

        <ListItem disablePadding>
          <ListItemButton
            component={NextLink}
            href="/abount"
            onClick={handleDrawerToggle}
            sx={{
              '&:hover': {
                bgcolor: 'rgba(0, 245, 255, 0.1)',
              }
            }}
          >
            <ListItemText
              primary="เกี่ยวกับเรา"
              primaryTypographyProps={{ fontWeight: 500 }}
            />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton
            component={NextLink}
            href="/contact"
            onClick={handleDrawerToggle}
            sx={{
              '&:hover': {
                bgcolor: 'rgba(0, 245, 255, 0.1)',
              }
            }}
          >
            <ListItemText
              primary="ติดต่อเรา"
              primaryTypographyProps={{ fontWeight: 500 }}
            />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background: 'rgba(10, 10, 26, 0.85)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(0, 245, 255, 0.2)',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3)',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar sx={{ py: 1 }}>
            {/* Mobile menu button */}
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{
                mr: 2,
                display: { md: 'none' },
                color: '#00f5ff'
              }}
            >
              <MenuIcon />
            </IconButton>

            {/* Logo */}
            <Box
              component={NextLink}
              href="/"
              sx={{
                display: 'flex',
                alignItems: 'center',
                textDecoration: 'none',
                mr: 4
              }}
            >
              <DirectionsCarIcon
                sx={{
                  fontSize: 40,
                  color: '#00f5ff',
                  mr: 1,
                  filter: 'drop-shadow(0 0 10px rgba(0, 245, 255, 0.5))'
                }}
              />
              <Typography
                variant="h5"
                noWrap
                sx={{
                  fontFamily: "'Orbitron', sans-serif",
                  fontWeight: 800,
                  background: 'linear-gradient(135deg, #00f5ff 0%, #ffffff 50%, #ff00ff 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: '0.05em',
                  display: { xs: 'none', sm: 'block' }
                }}
              >
                LUXURY MOTORS
              </Typography>
            </Box>

            {/* Desktop Navigation */}
            <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, gap: 1 }}>
              <Link
                component={NextLink}
                href="/"
                sx={{
                  px: 2,
                  py: 1,
                  color: pathname === '/' ? '#00f5ff' : 'rgba(255,255,255,0.8)',
                  fontWeight: 600,
                  textDecoration: 'none',
                  borderRadius: '8px',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    color: '#00f5ff',
                    bgcolor: 'rgba(0, 245, 255, 0.1)',
                  }
                }}
              >
                หน้าแรก
              </Link>

              {/* Brands Dropdown */}
              <Button
                onClick={handleClick}
                endIcon={<KeyboardArrowDownIcon sx={{
                  transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.3s ease'
                }} />}
                sx={{
                  px: 2,
                  color: 'rgba(255,255,255,0.8)',
                  fontWeight: 600,
                  textTransform: 'none',
                  borderRadius: '8px',
                  '&:hover': {
                    color: '#00f5ff',
                    bgcolor: 'rgba(0, 245, 255, 0.1)',
                  }
                }}
              >
                ยี่ห้อรถ
              </Button>
              <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                MenuListProps={{
                  'aria-labelledby': 'brand-button',
                }}
                sx={{
                  '& .MuiPaper-root': {
                    mt: 1,
                    minWidth: 200,
                    bgcolor: 'rgba(15, 15, 35, 0.98)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(0, 245, 255, 0.2)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
                  }
                }}
              >
                {carBrands.map((brand) => (
                  <MenuItem
                    key={brand.slug}
                    onClick={handleClose}
                    component={NextLink}
                    href={`/brand/${brand.slug}`}
                    sx={{
                      py: 1.5,
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        bgcolor: 'rgba(0, 245, 255, 0.15)',
                        color: '#00f5ff',
                      }
                    }}
                  >
                    <Box component="span" sx={{ mr: 2, fontSize: '1.2rem' }}>
                      {brand.logo}
                    </Box>
                    <Typography fontWeight={500}>{brand.name}</Typography>
                  </MenuItem>
                ))}
              </Menu>

              <Link
                component={NextLink}
                href="/abount"
                sx={{
                  px: 2,
                  py: 1,
                  color: pathname === '/abount' ? '#00f5ff' : 'rgba(255,255,255,0.8)',
                  fontWeight: 600,
                  textDecoration: 'none',
                  borderRadius: '8px',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    color: '#00f5ff',
                    bgcolor: 'rgba(0, 245, 255, 0.1)',
                  }
                }}
              >
                เกี่ยวกับเรา
              </Link>

              <Link
                component={NextLink}
                href="/contact"
                sx={{
                  px: 2,
                  py: 1,
                  color: pathname === '/contact' ? '#00f5ff' : 'rgba(255,255,255,0.8)',
                  fontWeight: 600,
                  textDecoration: 'none',
                  borderRadius: '8px',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    color: '#00f5ff',
                    bgcolor: 'rgba(0, 245, 255, 0.1)',
                  }
                }}
              >
                ติดต่อเรา
              </Link>
            </Box>

            {/* Login Button */}
            <Button
              component={NextLink}
              href="/login"
              variant="outlined"
              sx={{
                borderColor: 'rgba(0, 245, 255, 0.5)',
                color: '#00f5ff',
                fontWeight: 600,
                px: 3,
                '&:hover': {
                  borderColor: '#00f5ff',
                  bgcolor: 'rgba(0, 245, 255, 0.1)',
                  boxShadow: '0 0 20px rgba(0, 245, 255, 0.3)',
                }
              }}
            >
              เข้าสู่ระบบ
            </Button>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: 280,
            bgcolor: 'transparent',
          },
        }}
      >
        {drawer}
      </Drawer>

      {/* Spacer for fixed AppBar */}
      <Toolbar sx={{ mb: 2 }} />
    </>
  );
}