import { Container, Box, Typography, Card, CardContent, CardMedia, Grid, Button, Chip } from "@mui/material";
import Link from "next/link";
import SpeedIcon from '@mui/icons-material/Speed';
import LocalGasStationIcon from '@mui/icons-material/LocalGasStation';
import SettingsIcon from '@mui/icons-material/Settings';

// Flagship cars data for each brand
const flagshipCars = [
  {
    id: 1,
    brand: 'Porsche',
    brandSlug: 'porsche',
    name: 'Porsche 911 GT3 RS',
    price: 15900000,
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800',
    specs: { hp: '525', topSpeed: '312', engine: '4.0L Flat-6' },
    badge: 'FLAGSHIP',
    year: 2024
  },
  {
    id: 2,
    brand: 'BMW',
    brandSlug: 'bmw',
    name: 'BMW M8 Competition',
    price: 12500000,
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800',
    specs: { hp: '617', topSpeed: '305', engine: '4.4L V8 Twin-Turbo' },
    badge: 'PERFORMANCE',
    year: 2024
  },
  {
    id: 3,
    brand: 'McLaren',
    brandSlug: 'mclaren',
    name: 'McLaren 720S Spider',
    price: 28900000,
    image: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800',
    specs: { hp: '710', topSpeed: '341', engine: '4.0L V8 Twin-Turbo' },
    badge: 'SUPERCAR',
    year: 2024
  },
  {
    id: 4,
    brand: 'Mercedes-Benz',
    brandSlug: 'mercedes-benz',
    name: 'Mercedes-AMG GT Black Series',
    price: 23500000,
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800',
    specs: { hp: '730', topSpeed: '325', engine: '4.0L V8 Biturbo' },
    badge: 'EXCLUSIVE',
    year: 2024
  },
  {
    id: 5,
    brand: 'Toyota',
    brandSlug: 'toyota',
    name: 'Toyota GR Supra',
    price: 4990000,
    image: 'https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?w=800',
    specs: { hp: '382', topSpeed: '250', engine: '3.0L Inline-6 Turbo' },
    badge: 'SPORTS',
    year: 2024
  },
  {
    id: 6,
    brand: 'Honda',
    brandSlug: 'honda',
    name: 'Honda NSX Type S',
    price: 16900000,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
    specs: { hp: '600', topSpeed: '307', engine: '3.5L V6 Hybrid' },
    badge: 'HYBRID',
    year: 2024
  },
  {
    id: 7,
    brand: 'Nissan',
    brandSlug: 'nissan',
    name: 'Nissan GT-R NISMO',
    price: 13500000,
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800',
    specs: { hp: '600', topSpeed: '315', engine: '3.8L V6 Twin-Turbo' },
    badge: 'LEGEND',
    year: 2024
  },
];

function formatPrice(price: number) {
  return new Intl.NumberFormat('th-TH').format(price);
}

export default function Home() {
  return (
    <Box sx={{ minHeight: '100vh', pt: 4 }}>
      {/* Hero Section */}
      <Container maxWidth="xl">
        <Box
          sx={{
            textAlign: 'center',
            py: 8,
            px: 2,
            mb: 6,
            borderRadius: 4,
            background: 'linear-gradient(135deg, rgba(0, 245, 255, 0.1) 0%, rgba(255, 0, 255, 0.1) 100%)',
            border: '1px solid rgba(0, 245, 255, 0.2)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Animated background elements */}
          <Box
            sx={{
              position: 'absolute',
              top: '50%',
              left: '10%',
              width: 200,
              height: 200,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(0, 245, 255, 0.2) 0%, transparent 70%)',
              filter: 'blur(40px)',
              animation: 'float 6s ease-in-out infinite',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              top: '30%',
              right: '15%',
              width: 150,
              height: 150,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255, 0, 255, 0.2) 0%, transparent 70%)',
              filter: 'blur(40px)',
              animation: 'float 8s ease-in-out infinite reverse',
            }}
          />

          <Typography
            sx={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: { xs: '2rem', sm: '3rem', md: '4rem' },
              fontWeight: 900,
              mb: 2,
              background: 'linear-gradient(135deg, #00f5ff 0%, #ffffff 40%, #ff00ff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              position: 'relative',
              zIndex: 1,
            }}
          >
            Luxury Motors
          </Typography>
          <Typography
            variant="h5"
            sx={{
              color: 'rgba(255, 255, 255, 0.8)',
              mb: 4,
              fontWeight: 300,
              position: 'relative',
              zIndex: 1,
            }}
          >
            ยกระดับประสบการณ์การขับขี่ของคุณ
          </Typography>
          <Typography
            sx={{
              color: 'rgba(255, 255, 255, 0.6)',
              maxWidth: 600,
              mx: 'auto',
              mb: 4,
              position: 'relative',
              zIndex: 1,
            }}
          >
            ค้นพบคอลเลกชันรถหรูและซูเปอร์คาร์ระดับพรีเมียมจากแบรนด์ชั้นนำของโลก
            พร้อมบริการเฉพาะบุคคลและการรับประกันคุณภาพสูงสุด
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
            <Button
              variant="contained"
              size="large"
              sx={{
                background: 'linear-gradient(135deg, #00f5ff 0%, #00c2cb 100%)',
                color: '#000',
                fontWeight: 700,
                px: 4,
                py: 1.5,
                fontSize: '1rem',
                '&:hover': {
                  background: 'linear-gradient(135deg, #6effff 0%, #00f5ff 100%)',
                  boxShadow: '0 0 30px rgba(0, 245, 255, 0.5)',
                }
              }}
            >
              สำรวจรถทั้งหมด
            </Button>
            <Button
              variant="outlined"
              size="large"
              sx={{
                borderColor: 'rgba(255, 0, 255, 0.5)',
                color: '#ff00ff',
                fontWeight: 600,
                px: 4,
                py: 1.5,
                fontSize: '1rem',
                '&:hover': {
                  borderColor: '#ff00ff',
                  bgcolor: 'rgba(255, 0, 255, 0.1)',
                  boxShadow: '0 0 20px rgba(255, 0, 255, 0.3)',
                }
              }}
            >
              ติดต่อเรา
            </Button>
          </Box>
        </Box>

        {/* Featured Cars Section */}
        <Box sx={{ mb: 8 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
            <Box
              sx={{
                width: 4,
                height: 40,
                background: 'linear-gradient(180deg, #00f5ff 0%, #ff00ff 100%)',
                borderRadius: 2,
                mr: 2,
              }}
            />
            <Typography
              variant="h4"
              sx={{
                fontFamily: "'Orbitron', sans-serif",
                fontWeight: 700,
                color: '#fff',
              }}
            >
              รถเด่นประจำแบรนด์
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {flagshipCars.map((car) => (
              <Grid item xs={12} sm={6} lg={4} xl={3} key={car.id}>
                <Link href={`/brand/${car.brandSlug}/${car.id}`} style={{ textDecoration: 'none' }}>
                  <Card
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      bgcolor: 'rgba(20, 20, 40, 0.6)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(0, 245, 255, 0.15)',
                      borderRadius: 3,
                      overflow: 'hidden',
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                      cursor: 'pointer',
                      position: 'relative',
                      '&:hover': {
                        transform: 'translateY(-12px) scale(1.02)',
                        boxShadow: '0 20px 40px rgba(0, 245, 255, 0.25)',
                        border: '1px solid rgba(0, 245, 255, 0.4)',
                        '& .car-image': {
                          transform: 'scale(1.1)',
                        },
                      },
                    }}
                  >
                    {/* Badge */}
                    <Chip
                      label={car.badge}
                      size="small"
                      sx={{
                        position: 'absolute',
                        top: 16,
                        right: 16,
                        zIndex: 2,
                        background: car.badge === 'SUPERCAR'
                          ? 'linear-gradient(135deg, #ff00ff 0%, #ff5cff 100%)'
                          : car.badge === 'FLAGSHIP'
                            ? 'linear-gradient(135deg, #ffd700 0%, #ff8c00 100%)'
                            : 'linear-gradient(135deg, #00f5ff 0%, #00c2cb 100%)',
                        color: '#000',
                        fontWeight: 700,
                        fontSize: '0.65rem',
                        letterSpacing: '0.05em',
                      }}
                    />

                    {/* Car Image */}
                    <Box sx={{ position: 'relative', overflow: 'hidden', height: 200 }}>
                      <CardMedia
                        component="img"
                        className="car-image"
                        image={car.image}
                        alt={car.name}
                        sx={{
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'transform 0.4s ease',
                        }}
                      />
                      <Box
                        sx={{
                          position: 'absolute',
                          bottom: 0,
                          left: 0,
                          right: 0,
                          height: '50%',
                          background: 'linear-gradient(to top, rgba(10, 10, 26, 1) 0%, transparent 100%)',
                        }}
                      />
                    </Box>

                    <CardContent sx={{ flexGrow: 1, p: 3 }}>
                      {/* Brand & Year */}
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography
                          variant="caption"
                          sx={{
                            color: '#00f5ff',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                          }}
                        >
                          {car.brand}
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{ color: 'rgba(255, 255, 255, 0.5)' }}
                        >
                          {car.year}
                        </Typography>
                      </Box>

                      {/* Car Name */}
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 700,
                          color: '#fff',
                          mb: 2,
                          lineHeight: 1.3,
                        }}
                      >
                        {car.name}
                      </Typography>

                      {/* Specs */}
                      <Box
                        sx={{
                          display: 'flex',
                          gap: 2,
                          mb: 3,
                          flexWrap: 'wrap',
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <SpeedIcon sx={{ fontSize: 16, color: 'rgba(255, 255, 255, 0.5)' }} />
                          <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                            {car.specs.hp} HP
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <LocalGasStationIcon sx={{ fontSize: 16, color: 'rgba(255, 255, 255, 0.5)' }} />
                          <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                            {car.specs.topSpeed} km/h
                          </Typography>
                        </Box>
                      </Box>

                      {/* Price */}
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'baseline',
                          justifyContent: 'space-between',
                          pt: 2,
                          borderTop: '1px solid rgba(0, 245, 255, 0.1)',
                        }}
                      >
                        <Typography
                          sx={{
                            fontFamily: "'Orbitron', sans-serif",
                            fontWeight: 700,
                            fontSize: '1.25rem',
                            color: '#00f5ff',
                            textShadow: '0 0 10px rgba(0, 245, 255, 0.3)',
                          }}
                        >
                          ฿{formatPrice(car.price)}
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{ color: 'rgba(255, 255, 255, 0.4)' }}
                        >
                          ดูรายละเอียด →
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Link>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Stats Section */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            gap: 3,
            mb: 8,
          }}
        >
          {[
            { value: '7', label: 'แบรนด์ชั้นนำ' },
            { value: '50+', label: 'รุ่นรถพร้อมส่งมอบ' },
            { value: '99%', label: 'ลูกค้าพึงพอใจ' },
            { value: '24/7', label: 'บริการหลังการขาย' },
          ].map((stat, index) => (
            <Box
              key={index}
              sx={{
                textAlign: 'center',
                py: 4,
                px: 2,
                borderRadius: 3,
                background: 'rgba(20, 20, 40, 0.4)',
                border: '1px solid rgba(0, 245, 255, 0.1)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  background: 'rgba(20, 20, 40, 0.6)',
                  border: '1px solid rgba(0, 245, 255, 0.3)',
                  transform: 'translateY(-4px)',
                },
              }}
            >
              <Typography
                sx={{
                  fontFamily: "'Orbitron', sans-serif",
                  fontSize: { xs: '2rem', md: '2.5rem' },
                  fontWeight: 800,
                  background: 'linear-gradient(135deg, #00f5ff 0%, #ff00ff 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  mb: 1,
                }}
              >
                {stat.value}
              </Typography>
              <Typography
                sx={{
                  color: 'rgba(255, 255, 255, 0.7)',
                  fontWeight: 500,
                }}
              >
                {stat.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}