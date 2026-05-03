import './App.css';
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useState } from 'react';
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Container,
    Box,
    Card,
    CardMedia,
    CardContent,
    Snackbar,
    Alert,
    TextField
} from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import bgImage from '../src/photo1.jpg'; //
import deal1 from "../src/slide1.webp";
import deal2 from "../src/slide2.webp";
import deal3 from "../src/slide3.webp";
import bangkok from "../src/bangkok.jpg";
import dubai from "../src/dubai.webp";
import goa from "../src/Goa.webp";
import jaipur from "../src/Jaipur.jpg";
import manali from "../src/Manali,.webp";
import tokyo from "../src/tokyo.webp";
import varanasi from "../src/Varanasi.webp";
const darkTheme = createTheme({
    palette: {
        mode: 'dark',
        background: {
            default: '#000',
            paper: '#111',
        },
        text: {
            primary: '#fff',
            secondary: '#ccc',
        },
        primary: {
            main: '#fff',
        },
    },
});


function App() {
    const settings = {
        dots: false,
        infinite: true,
        speed: 600,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 5000,
        arrows: true
    };

    const [email, setEmail] = useState('');
    const [open, setOpen] = useState(false);

    const handleSubscribe = () => {
        // Add your subscription logic here (API call, etc.)
        if (email) {
            setOpen(true);
            setEmail('');
        }
    };

    const handleClose = (event, reason) => {
        if (reason === 'clickaway') return;
        setOpen(false);
    };


    return (


        <>
            <ThemeProvider theme={darkTheme}>
                <CssBaseline />
                <Box>

                    <AppBar position="absolute" elevation={0} sx={{ backgroundColor: 'transparent' }}>
                        <Toolbar>
                            <Typography variant="h6" color='black' sx={{ flexGrow: 1 }}>
                                WanderWorld
                            </Typography>
                            <Button color="inherit">Home</Button>
                            <Button color="inherit">Destinations</Button>
                            <Button color="inherit">Contact</Button>
                            <Button color="inherit">Blog</Button>
                            <Button color="inherit">Info</Button>
                        </Toolbar>
                    </AppBar>

                    {/* Hero Banner */}
                    <Box
                        sx={{
                            backgroundImage: `url(${bgImage})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            height: '60vh',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#fff',
                            textAlign: 'center',
                            px: 2,
                        }}
                    >
                        <Box>
                            <Typography variant="h3" fontWeight="bold">
                                Discover Your Next Journey
                            </Typography>
                            <Typography variant="h6" mt={2}>
                                Book your dream vacation today.
                            </Typography>
                        </Box>
                    </Box>


                    {/* Destination Explorer Section */}
                    <Box py={6}>
                        <Container>
                            <Typography variant="h4" align="center" gutterBottom>
                                Explore by Destination Type
                            </Typography>

                            {/* Filter Buttons */}
                            <Box display="flex" justifyContent="center" flexWrap="wrap" gap={2} my={4}>
                                <Button variant="outlined">All</Button>
                                <Button variant="outlined">Beaches</Button>
                                <Button variant="outlined">Mountains</Button>
                                <Button variant="outlined">Cities</Button>
                                <Button variant="outlined">Cultural</Button>
                            </Box>

                            {/* Cards Grid */}
                            <div className="cards-grid">

                                {/* 1 - Swiss Alps */}
                                <div className="card-item">
                                    <Card>
                                        <CardMedia component="img" height="100%" image={deal2} alt="Swiss Alps" />
                                        <CardContent>
                                            <Typography variant="h6">Swiss Alps, Switzerland</Typography>
                                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                                Breathtaking mountain escapes with snowy peaks and stunning scenery.
                                            </Typography>
                                            <Button variant="outlined">Book now</Button>
                                        </CardContent>
                                    </Card>
                                </div>

                                {/* 2 */}
                                <div className="card-item">
                                    <Card>
                                        <CardMedia component="img" height="100%" image={deal3} alt="Paris" />
                                        <CardContent>
                                            <Typography variant="h6">Paris, France</Typography>
                                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                                The City of Love – Eiffel Tower, Louvre, and charming cafes.
                                            </Typography>
                                            <Button variant="outlined">Book now</Button>
                                        </CardContent>
                                    </Card>
                                </div>

                                {/* 3 */}
                                <div className="card-item">
                                    <Card>
                                        <CardMedia component="img" height="100%" image={bangkok} alt="Bangkok" />
                                        <CardContent>
                                            <Typography variant="h6">Bangkok, Thailand</Typography>
                                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                                Temples, street food, shopping, and nightlife.
                                            </Typography>
                                            <Button variant="outlined">Book now</Button>
                                        </CardContent>
                                    </Card>
                                </div>

                                {/* 4 */}
                                <div className="card-item">
                                    <Card>
                                        <CardMedia component="img" height="100%" image={dubai} alt="Dubai" />
                                        <CardContent>
                                            <Typography variant="h6">Dubai, UAE</Typography>
                                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                                Luxury, desert adventures, and Burj Khalifa.
                                            </Typography>
                                            <Button variant="outlined">Book now</Button>
                                        </CardContent>
                                    </Card>
                                </div>

                                {/* 5 */}
                                <div className="card-item">
                                    <Card>
                                        <CardMedia component="img" height="100%" image={goa} alt="Goa" />
                                        <CardContent>
                                            <Typography variant="h6">Goa, India</Typography>
                                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                                Beach parties, sunset views, and shacks.
                                            </Typography>
                                            <Button variant="outlined">Book now</Button>
                                        </CardContent>
                                    </Card>
                                </div>

                                {/* 6 */}
                                <div className="card-item">
                                    <Card>
                                        <CardMedia component="img" height="100%" image={jaipur} alt="Jaipur" />
                                        <CardContent>
                                            <Typography variant="h6">Jaipur, Rajasthan</Typography>
                                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                                Forts, palaces, and colorful bazaars.
                                            </Typography>
                                            <Button variant="outlined">Book now</Button>
                                        </CardContent>
                                    </Card>
                                </div>

                                {/* 7 */}
                                <div className="card-item">
                                    <Card>
                                        <CardMedia component="img" height="100%" image={manali} alt="Manali" />
                                        <CardContent>
                                            <Typography variant="h6">Manali, Himachal</Typography>
                                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                                Snow-capped peaks and adventure sports.
                                            </Typography>
                                            <Button variant="outlined">Book now</Button>
                                        </CardContent>
                                    </Card>
                                </div>

                                {/* 8 */}
                                <div className="card-item">
                                    <Card>
                                        <CardMedia component="img" height="100%" image={tokyo} alt="Tokyo" />
                                        <CardContent>
                                            <Typography variant="h6">Tokyo, Japan</Typography>
                                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                                Anime, cherry blossoms, and sushi.
                                            </Typography>
                                            <Button variant="outlined">Book now</Button>
                                        </CardContent>
                                    </Card>
                                </div>

                                {/* 9 */}
                                <div className="card-item">
                                    <Card>
                                        <CardMedia component="img" height="100% " image={varanasi} alt="Varanasi" />
                                        <CardContent>
                                            <Typography variant="h6">Varanasi, India</Typography>
                                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                                Ganga Aartis, temples, and spiritual vibes.
                                            </Typography>
                                            <Button variant="outlined" >Book now</Button>
                                        </CardContent>
                                    </Card>
                                </div>

                            </div>
                        </Container>
                    </Box>


                    <Box py={6} sx={{ backgroundColor: "black" }}>
                        <Container>
                            <Typography variant="h4" align="center" gutterB ottom>
                                Top Deals / Featured Packages
                            </Typography>

                            <Slider {...settings}>
                                {/* Deal 1 */}
                                <Box px={2} py={2}>
                                    <Card
                                        sx={{
                                            maxWidth: 600,
                                            mx: 'auto',
                                            borderRadius: 3,
                                            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                                            transition: '0.3s ease-in-out',
                                            '&:hover': {
                                                boxShadow: '0 8px 30px rgba(0, 0, 0, 0.15)',
                                                transform: 'translateY(-4px)',
                                            },
                                        }}
                                    >
                                        <CardMedia
                                            component="img"
                                            height="100%"
                                            image={deal1}
                                            alt="Deal 1"
                                            sx={{ objectFit: 'cover' }}
                                        />
                                        <CardContent sx={{ padding: 3 }}>
                                            <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
                                                Maldives Honeymoon Special
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                                sx={{ my: 2, lineHeight: 1.6 }}
                                            >
                                                5 Nights | Flights + Stay + Water Villa + Meals
                                            </Typography>
                                            <Button
                                                variant="outlined"
                                                sx={{
                                                    background: 'black',
                                                    borderRadius: 5,
                                                    padding: '8px 24px',
                                                    textTransform: 'none',
                                                    fontWeight: 'medium',
                                                    '&:hover': {
                                                        background: 'linear-gradient(45deg, #1565c0, #2196f3)',
                                                    },
                                                }}
                                            >
                                                Book Now
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </Box>
                                <Box px={2} py={2}>
                                    <Card
                                        sx={{
                                            maxWidth: 600,
                                            mx: 'auto',
                                            borderRadius: 3,
                                            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                                            transition: '0.3s ease-in-out',
                                            '&:hover': {
                                                boxShadow: '0 8px 30px rgba(0, 0, 0, 0.15)',
                                                transform: 'translateY(-4px)',
                                            },
                                        }}
                                    >
                                        <CardMedia
                                            component="img"
                                            height="100%"
                                            image={deal2}
                                            alt="Deal 2"
                                            sx={{ objectFit: 'cover' }}
                                        />
                                        <CardContent sx={{ padding: 3 }}>
                                            <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
                                                Swizz Alps Adventure
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                                sx={{ my: 2, lineHeight: 1.6 }}
                                            >
                                                7 Nights | Flights + Stay + Mountain Villa + Meals
                                            </Typography>
                                            <Button
                                                variant="outlined"
                                                sx={{
                                                    background: 'black',
                                                    borderRadius: 5,
                                                    padding: '8px 24px',
                                                    textTransform: 'none',
                                                    fontWeight: 'medium',
                                                    '&:hover': {
                                                        background: 'linear-gradient(45deg, #1565c0, #2196f3)',
                                                    },
                                                }}
                                            >
                                                Book Now
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </Box>
                                <Box px={2} py={2}>
                                    <Card
                                        sx={{
                                            maxWidth: 600,
                                            mx: 'auto',
                                            borderRadius: 3,
                                            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                                            transition: '0.3s ease-in-out',
                                            '&:hover': {
                                                boxShadow: '0 8px 30px rgba(0, 0, 0, 0.15)',
                                                transform: 'translateY(-4px)',
                                            },
                                        }}
                                    >
                                        <CardMedia
                                            component="img"
                                            height="100%"
                                            image={deal3}
                                            alt="Deal 3"
                                            sx={{ objectFit: 'cover' }}
                                        />
                                        <CardContent sx={{ padding: 3 }}>
                                            <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
                                                Paris Romantic Getaway
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                                sx={{ my: 2, lineHeight: 1.6 }}
                                            >
                                                8 Nights | Flights + Stay + Premium Villa + Meals
                                            </Typography>
                                            <Button
                                                variant="outlined"
                                                sx={{
                                                    background: 'black',
                                                    borderRadius: 5,
                                                    padding: '8px 24px',
                                                    textTransform: 'none',
                                                    fontWeight: 'medium',
                                                    '&:hover': {
                                                        background: 'linear-gradient(45deg, #1565c0, #2196f3)',
                                                    },
                                                }}
                                            >
                                                Book Now
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </Box>
                            </Slider>
                        </Container>
                    </Box>


                    {/* Customer Testimonials Section */}
                    <Box py={6} sx={{ backgroundColor: '#111' }}>
                        <Container>
                            <Typography variant="h4" align="center" gutterBottom sx={{ color: 'white', mb: 4 }}>
                                What Our Travelers Say
                            </Typography>

                            <Box
                                display="flex"
                                justifyContent="center"
                                flexWrap="wrap"
                                gap={4}
                            >
                                {/* Testimonial 1 */}
                                <Card sx={{ maxWidth: 300, bgcolor: '#222', color: 'white' }}>
                                    <CardContent>
                                        <Typography variant="body1" sx={{ fontStyle: 'italic', mb: 2 }}>
                                            "WanderWorld planned an amazing trip for me! The destinations were breathtaking and the service was top-notch."
                                        </Typography>
                                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                                            – Sara Z.
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            Traveler from New York
                                        </Typography>
                                    </CardContent>
                                </Card>

                                {/* Testimonial 2 */}
                                <Card sx={{ maxWidth: 300, bgcolor: '#222', color: 'white' }}>
                                    <CardContent>
                                        <Typography variant="body1" sx={{ fontStyle: 'italic', mb: 2 }}>
                                            "Booked my honeymoon through WanderWorld and everything was perfect, from flights to accommodation!"
                                        </Typography>
                                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                                            – Pushkar D.
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            Newlywed couple from Mumbai
                                        </Typography>
                                    </CardContent>
                                </Card>

                                {/* Testimonial 3 */}
                                <Card sx={{ maxWidth: 300, bgcolor: '#222', color: 'white' }}>
                                    <CardContent>
                                        <Typography variant="body1" sx={{ fontStyle: 'italic', mb: 2 }}>
                                            "Excellent customer support and fantastic travel packages. Highly recommend WanderWorld!"
                                        </Typography>
                                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                                            – Poonam D.
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            Frequent traveler from London
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Box>
                        </Container>
                    </Box>

                    {/* Blog Highlights / Travel Tips Section */}
                    <Box py={6} sx={{ backgroundColor: '#121212' }}>
                        <Container>
                            <Typography variant="h4" align="center" gutterBottom sx={{ color: 'white', mb: 4 }}>
                                Travel Tips & Latest from Our Blog
                            </Typography>

                            <Box display="flex" justifyContent="center" flexWrap="wrap" gap={4}>
                                {/* Blog Post 1 */}
                                <Card sx={{ maxWidth: 320, bgcolor: '#222', color: 'white' }}>
                                    <CardMedia
                                        component="img"
                                        height="180"
                                        image="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
                                        alt="Travel Packing Tips"
                                    />
                                    <CardContent>
                                        <Typography variant="h6" gutterBottom>
                                            Ultimate Packing Tips for Stress-Free Travel
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                            Discover how to pack light and smart for your next adventure with our expert guide.
                                        </Typography>
                                        <Button variant="outlined" sx={{ color: 'white', borderColor: 'white', textTransform: 'none' }}>
                                            Read More
                                        </Button>
                                    </CardContent>
                                </Card>

                                {/* Blog Post 2 */}
                                <Card sx={{ maxWidth: 320, bgcolor: '#222', color: 'white' }}>
                                    <CardMedia
                                        component="img"
                                        height="180"
                                        image="https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=80"
                                        alt="Best Beaches to Visit"
                                    />
                                    <CardContent>
                                        <Typography variant="h6" gutterBottom>
                                            Top 10 Beaches to Visit in 2025
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
                                            From hidden gems to popular spots, explore the best beaches around the world.
                                        </Typography>
                                        <Button variant="outlined" sx={{ color: 'white', borderColor: 'white', textTransform: 'none' }}>
                                            Read More
                                        </Button>
                                    </CardContent>
                                </Card>

                                {/* Blog Post 3 */}
                                <Card sx={{ maxWidth: 320, bgcolor: '#222', color: 'white' }}>
                                    <CardMedia
                                        component="img"
                                        height="180"
                                        image="https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80"
                                        alt="Cultural Travel Experiences"
                                    />
                                    <CardContent>
                                        <Typography variant="h6" gutterBottom>
                                            Immersive Cultural Travel Experiences
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                            How to connect with local cultures and create unforgettable memories.
                                        </Typography>
                                        <Button variant="outlined" sx={{ color: 'white', borderColor: 'white', textTransform: 'none' }}>
                                            Read More
                                        </Button>
                                    </CardContent>
                                </Card>
                            </Box>
                        </Container>
                    </Box>

                    <Box py={6} sx={{ backgroundColor: '#121212', color: 'white' }}>
                        <Container maxWidth="sm" sx={{ textAlign: 'center' }}>
                            <Typography variant="h4" gutterBottom>
                                Subscribe to Our Newsletter
                            </Typography>
                            <Typography variant="body1" sx={{ mb: 3 }}>
                                Get the latest travel tips, deals, and updates straight to your inbox.
                            </Typography>

                            <Box
                                component="form"
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    handleSubscribe();
                                }}
                                sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}
                            >
                                <TextField
                                    variant="filled"
                                    label="Your Email"
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    sx={{ bgcolor: '#222', borderRadius: 1, input: { color: 'white' }, minWidth: '250px' }}
                                // InputLabelProps={{ style: { color: 'white' } }}
                                />
                                <Button
                                    type="submit"
                                    variant="outlined"
                                    sx={{
                                        backgroundColor: 'black',
                                        color: 'white',
                                        borderRadius: 20,
                                        textTransform: 'none',
                                        px: 4,
                                        '&:hover': {
                                            backgroundColor: '#1565c0',
                                        },
                                    }}
                                >
                                    Subscribe
                                </Button>
                            </Box>

                            {/* Success Snackbar */}
                            <Snackbar open={open} autoHideDuration={4000} onClose={handleClose} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
                                <Alert onClose={handleClose} severity="success" sx={{ width: '100%' }}>
                                    Thank you for subscribing!
                                </Alert>
                            </Snackbar>
                        </Container>
                    </Box>




                    {/* Footer */}
                    <Box bgcolor="primary.main" color="black" py={4} mt={6}>
                        <Container>
                            <Typography variant="body1" align="center">
                                &copy; 2025 WanderWorld. All rights reserved.
                            </Typography>
                        </Container>
                    </Box>




                </Box>
            </ThemeProvider>


        </>


    )
}


export default App;
