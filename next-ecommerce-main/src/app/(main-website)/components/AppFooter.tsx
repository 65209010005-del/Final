"use client";

import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import Box from "@mui/material/Box";
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import YouTubeIcon from '@mui/icons-material/YouTube';

function Copyright(props: any) {
  return (
    <Typography
      variant="body2"
      color="text.secondary"
      align="center"
      {...props}
    >
      {"Copyright ©"}
      <Link
        color="inherit"
        href="/"
        sx={{
          ml: 0.5,
          color: '#00f5ff',
          textDecoration: 'none',
          '&:hover': {
            textDecoration: 'underline'
          }
        }}
      >
        Luxury Motors {new Date().getFullYear()}
      </Link>
    </Typography>
  );
}

const footers = [
  {
    title: "แบรนด์",
    description: ["Porsche", "BMW", "McLaren", "Mercedes-Benz", "Toyota", "Honda", "Nissan"],
  },
  {
    title: "บริการ",
    description: [
      "รับซื้อ-ขายรถ",
      "สินเชื่อรถยนต์",
      "ประกันภัย",
      "ศูนย์บริการ",
      "อะไหล่แท้",
    ],
  },
  {
    title: "ข้อมูล",
    description: [
      "เกี่ยวกับเรา",
      "ข่าวสาร",
      "โปรโมชั่น",
      "สาขา",
    ],
  },
  {
    title: "ช่วยเหลือ",
    description: ["ติดต่อเรา", "คำถามที่พบบ่อย", "นโยบายความเป็นส่วนตัว", "ข้อกำหนดการใช้งาน"],
  },
];

export default function AppFooter() {
  return (
    <>
      {/* Footer */}
      <Box
        component="footer"
        sx={{
          mt: 8,
          pt: 6,
          pb: 4,
          background: 'linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.3) 100%)',
          borderTop: '1px solid rgba(0, 245, 255, 0.1)',
        }}
      >
        <Container maxWidth="lg">
          {/* Logo and Social */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              justifyContent: 'space-between',
              alignItems: { xs: 'center', md: 'flex-start' },
              mb: 6,
              pb: 4,
              borderBottom: '1px solid rgba(0, 245, 255, 0.1)',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', mb: { xs: 3, md: 0 } }}>
              <DirectionsCarIcon
                sx={{
                  fontSize: 48,
                  color: '#00f5ff',
                  mr: 2,
                  filter: 'drop-shadow(0 0 10px rgba(0, 245, 255, 0.5))'
                }}
              />
              <Box>
                <Typography
                  variant="h5"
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
                <Typography
                  variant="caption"
                  sx={{ color: 'rgba(255, 255, 255, 0.5)' }}
                >
                  Premium Car Dealership
                </Typography>
              </Box>
            </Box>

            {/* Social Icons */}
            <Box sx={{ display: 'flex', gap: 2 }}>
              {[
                { icon: <FacebookIcon />, label: 'Facebook' },
                { icon: <InstagramIcon />, label: 'Instagram' },
                { icon: <TwitterIcon />, label: 'Twitter' },
                { icon: <YouTubeIcon />, label: 'YouTube' },
              ].map((social, index) => (
                <Box
                  key={index}
                  component="a"
                  href="#"
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    bgcolor: 'rgba(0, 245, 255, 0.1)',
                    border: '1px solid rgba(0, 245, 255, 0.2)',
                    color: '#00f5ff',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      bgcolor: 'rgba(0, 245, 255, 0.2)',
                      transform: 'translateY(-4px)',
                      boxShadow: '0 8px 20px rgba(0, 245, 255, 0.3)',
                    }
                  }}
                  aria-label={social.label}
                >
                  {social.icon}
                </Box>
              ))}
            </Box>
          </Box>

          {/* Footer Links */}
          <Grid container spacing={4} justifyContent="space-between">
            {footers.map((footer) => (
              <Grid item xs={6} sm={3} key={footer.title}>
                <Typography
                  variant="h6"
                  gutterBottom
                  sx={{
                    color: '#fff',
                    fontWeight: 600,
                    mb: 2,
                    position: 'relative',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      bottom: -8,
                      left: 0,
                      width: 30,
                      height: 2,
                      background: 'linear-gradient(90deg, #00f5ff, transparent)',
                    }
                  }}
                >
                  {footer.title}
                </Typography>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {footer.description.map((item) => (
                    <li key={item} style={{ marginBottom: 8 }}>
                      <Link
                        href="#"
                        sx={{
                          color: 'rgba(255, 255, 255, 0.6)',
                          textDecoration: 'none',
                          fontSize: '0.9rem',
                          transition: 'all 0.2s ease',
                          '&:hover': {
                            color: '#00f5ff',
                          }
                        }}
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Grid>
            ))}
          </Grid>

          {/* Bottom Bar */}
          <Box
            sx={{
              mt: 6,
              pt: 3,
              borderTop: '1px solid rgba(0, 245, 255, 0.1)',
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <Copyright />
            <Typography
              variant="caption"
              sx={{ color: 'rgba(255, 255, 255, 0.4)' }}
            >
              Powered by Next.js & Material UI
            </Typography>
          </Box>
        </Container>
      </Box>
      {/* End footer */}
    </>
  );
}
