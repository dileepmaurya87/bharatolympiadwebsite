import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  TextField,
  AppBar,
  Toolbar,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useTheme,
  useMediaQuery,
  Paper,
  Divider,
  Avatar,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import {
  Menu as MenuIcon,
  School,
  EmojiEvents,
  Assessment,
  Groups,
  WorkspacePremium,
  ExpandMore,
  Phone,
  Email,
  LocationOn,
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const benefits = [
    {
      icon: <Assessment sx={{ fontSize: 60, color: '#1976d2' }} />,
      title: 'Unlock Your Academic Ranking',
      description: 'Discover exactly where you stand among your peers in school, district, state, and nationally.'
    },
    {
      icon: <EmojiEvents sx={{ fontSize: 60, color: '#ff9800' }} />,
      title: 'Measure Your Competitive Edge',
      description: 'Test your readiness for competitive exams and ensure you\'re primed for success.'
    },
    {
      icon: <School sx={{ fontSize: 60, color: '#4caf50' }} />,
      title: 'All Subjects, All-in-One',
      description: 'Participate in exams across all subjects. Weakness in one won\'t hold you back from becoming a champion.'
    },
    {
      icon: <Groups sx={{ fontSize: 60, color: '#9c27b0' }} />,
      title: 'Expand Your Horizons',
      description: 'See your ranking beyond school walls - district, state, and national standings revealed.'
    },
    {
      icon: <WorkspacePremium sx={{ fontSize: 60, color: '#f44336' }} />,
      title: 'Claim Your Rewards',
      description: 'Top performers receive coaching courses worth ₹8999, certificates, and recognition.'
    },
  ];

  const levels = [
    {
      level: 'Level 1',
      title: 'Primary Adventures',
      description: 'Start your journey with 7 trial exams followed by the entrance exam. Completely FREE to start!',
      color: '#e3f2fd'
    },
    {
      level: 'Level 2',
      title: 'The Semi-Final Challenge',
      description: 'Ace the entrance exam to reach semi-finals. Registration fee: ₹350 (pay only after qualifying).',
      color: '#f3e5f5'
    },
    {
      level: 'Level 3',
      title: 'The Grand Finale',
      description: 'Top 1000 semi-finalists advance to the final round, showcasing their prowess on the grand stage.',
      color: '#fff3e0'
    },
    {
      level: 'Level 4',
      title: 'The Interview Insight',
      description: 'Top 10 finalists face the ultimate interview round to determine the champions.',
      color: '#e8f5e9'
    }
  ];

  const prizes = [
    {
      title: 'Participation Certificate',
      description: 'All students participating in the school level receive a Participation Certificate.',
      icon: '📜'
    },
    {
      title: 'Free Coaching Course',
      description: 'Top 35 students of each school get next year\'s online coaching on "First Education Care App" - FREE!',
      icon: '🎓'
    },
    {
      title: 'Congratulation Certificate',
      description: 'Top 25 students qualifying for district level receive a special Congratulation Certificate.',
      icon: '🏆'
    },
    {
      title: 'Entrepreneurship Course',
      description: 'All state level students receive entrepreneurship or web development course (Startup India initiative).',
      icon: '💼'
    }
  ];

  const faqs = [
    {
      question: 'How do I register for India Olympiad?',
      answer: 'Click on "Enroll Yourself" and fill in your details. Registration is FREE! You only pay ₹350 after you clear the entrance exam.'
    },
    {
      question: 'What subjects are covered?',
      answer: 'We cover all major subjects including Mathematics, Science, English, Social Studies, and more. You can participate in all subjects.'
    },
    {
      question: 'When do I need to pay the registration fee?',
      answer: 'You pay ₹350 ONLY after you successfully clear the entrance exam. No payment required upfront!'
    },
    {
      question: 'How are rankings calculated?',
      answer: 'Rankings are calculated at four levels: School, District, State, and National based on your exam performance.'
    },
    {
      question: 'What rewards do I get?',
      answer: 'Rewards include certificates, free coaching courses worth ₹8999, entrepreneurship courses, and recognition at various levels.'
    }
  ];

  const handleContactSubmit = (e) => {
    e.preventDefault();
    // API call to submit contact form
    console.log('Contact form submitted:', contactForm);
    alert('Thank you for contacting us! We will get back to you soon.');
    setContactForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <Box sx={{ bgcolor: '#f5f5f5' }}>
      {/* Header */}
      <AppBar position="sticky" sx={{ bgcolor: 'white', color: 'black', boxShadow: 2 }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold', color: '#1976d2' }}>
            India Olympiad
          </Typography>
          
          {!isMobile ? (
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button color="inherit" href="#about">About</Button>
              <Button color="inherit" href="#benefits">Benefits</Button>
              <Button color="inherit" href="#levels">Levels</Button>
              <Button color="inherit" href="#prizes">Prizes</Button>
              <Button color="inherit" href="#contact">Contact</Button>
              <Button variant="outlined" onClick={() => window.location.href = process.env.REACT_APP_STUDENT_PORTAL_URL + '/login'}>
                Student Login
              </Button>
              <Button variant="contained" onClick={() => window.location.href = process.env.REACT_APP_STUDENT_PORTAL_URL + '/register'}>
                Enroll Now
              </Button>
            </Box>
          ) : (
            <IconButton onClick={() => setMobileMenuOpen(true)}>
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* Mobile Menu */}
      <Drawer anchor="right" open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)}>
        <List sx={{ width: 250 }}>
          <ListItem button onClick={() => { setMobileMenuOpen(false); }}>
            <ListItemText primary="About" />
          </ListItem>
          <ListItem button onClick={() => { setMobileMenuOpen(false); }}>
            <ListItemText primary="Benefits" />
          </ListItem>
          <ListItem button onClick={() => { setMobileMenuOpen(false); }}>
            <ListItemText primary="Levels" />
          </ListItem>
          <ListItem button onClick={() => { setMobileMenuOpen(false); }}>
            <ListItemText primary="Prizes" />
          </ListItem>
          <ListItem button onClick={() => window.location.href = process.env.REACT_APP_STUDENT_PORTAL_URL + '/login'}>
            <ListItemText primary="Student Login" />
          </ListItem>
          <ListItem button onClick={() => window.location.href = process.env.REACT_APP_STUDENT_PORTAL_URL + '/register'}>
            <ListItemText primary="Enroll Now" />
          </ListItem>
        </List>
      </Drawer>

      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: { xs: 8, md: 15 },
          textAlign: 'center'
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h2" sx={{ fontWeight: 'bold', mb: 3, fontSize: { xs: '2rem', md: '3.5rem' } }}>
            Discover the Thrilling World of India Olympiad
          </Typography>
          <Typography variant="h5" sx={{ mb: 4, opacity: 0.9, fontSize: { xs: '1rem', md: '1.5rem' } }}>
            Unlock Your Potential. Compete Nationally. Excel Academically.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button 
              variant="contained" 
              size="large"
              onClick={() => window.location.href = process.env.REACT_APP_STUDENT_PORTAL_URL + '/register'}
              sx={{ 
                bgcolor: 'white', 
                color: '#667eea',
                px: 4,
                py: 1.5,
                fontSize: '1.1rem',
                '&:hover': { bgcolor: '#f0f0f0' }
              }}
            >
              Enroll Yourself
            </Button>
            <Button 
              variant="outlined" 
              size="large"
              sx={{ 
                borderColor: 'white',
                color: 'white',
                px: 4,
                py: 1.5,
                fontSize: '1.1rem',
                '&:hover': { borderColor: '#f0f0f0', bgcolor: 'rgba(255,255,255,0.1)' }
              }}
            >
              Learn More
            </Button>
          </Box>
          <Typography variant="body1" sx={{ mt: 3, fontSize: '1.1rem' }}>
            Registration Fee: ₹350/- (Pay only after clearing entrance exam)
          </Typography>
        </Container>
      </Box>

      {/* About Section */}
      <Container maxWidth="lg" sx={{ py: 8 }} id="about">
        <Typography variant="h3" align="center" sx={{ fontWeight: 'bold', mb: 2 }}>
          About India Olympiad
        </Typography>
        <Divider sx={{ width: 100, mx: 'auto', mb: 4, borderWidth: 2, borderColor: '#1976d2' }} />
        
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.8 }}>
              Education serves as the bedrock for personal growth and societal advancement. 
              India Olympiad has been fostering the academic odyssey of students for years, 
              helping them discover and unlock their true potential.
            </Typography>
            <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.8 }}>
              We've seamlessly transitioned into online education, making excellence accessible 
              to every student across India. With just a click, students embark on a journey 
              of discovery and growth.
            </Typography>
            <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.8 }}>
              India Olympiad goes beyond conventional exams by offering comprehensive analysis 
              of student performance, providing invaluable insights for educators, mentors, 
              and parents alike.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card sx={{ boxShadow: 4 }}>
              <CardMedia
                component="img"
                height="400"
                image="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800"
                alt="Students learning"
              />
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* Benefits Section */}
      <Box sx={{ bgcolor: 'white', py: 8 }} id="benefits">
        <Container maxWidth="lg">
          <Typography variant="h3" align="center" sx={{ fontWeight: 'bold', mb: 2 }}>
            Why You Can't Miss Out
          </Typography>
          <Divider sx={{ width: 100, mx: 'auto', mb: 6, borderWidth: 2, borderColor: '#1976d2' }} />
          
          <Grid container spacing={4}>
            {benefits.map((benefit, index) => (
              <Grid item xs={12} md={6} lg={4} key={index}>
                <Card 
                  sx={{ 
                    height: '100%',
                    transition: 'transform 0.3s',
                    '&:hover': {
                      transform: 'translateY(-10px)',
                      boxShadow: 6
                    }
                  }}
                >
                  <CardContent sx={{ textAlign: 'center', p: 4 }}>
                    <Box sx={{ mb: 2 }}>
                      {benefit.icon}
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2 }}>
                      {benefit.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                      {benefit.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Box sx={{ textAlign: 'center', mt: 6 }}>
            <Button 
              variant="contained" 
              size="large"
              onClick={() => window.location.href = process.env.REACT_APP_STUDENT_PORTAL_URL + '/register'}
              sx={{ px: 6, py: 2, fontSize: '1.1rem' }}
            >
              Join Now
            </Button>
          </Box>
        </Container>
      </Box>

      {/* How to Participate */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h3" align="center" sx={{ fontWeight: 'bold', mb: 2 }}>
          Join the Journey in Just 5 Steps
        </Typography>
        <Divider sx={{ width: 100, mx: 'auto', mb: 6, borderWidth: 2, borderColor: '#1976d2' }} />
        
        <Grid container spacing={4}>
          {[
            { step: '1', title: 'Register', desc: 'Sign up with your details - completely FREE!' },
            { step: '2', title: 'Trial Exams', desc: 'Take 7 trial exams to prepare yourself' },
            { step: '3', title: 'Entrance Exam', desc: 'Clear the entrance exam to qualify' },
            { step: '4', title: 'Pay Fee', desc: 'Pay ₹350 only after qualifying' },
            { step: '5', title: 'Compete', desc: 'Take semi-finals, finals, and win!' }
          ].map((item, index) => (
            <Grid item xs={12} sm={6} md={2.4} key={index}>
              <Paper 
                sx={{ 
                  p: 3, 
                  textAlign: 'center',
                  height: '100%',
                  bgcolor: index % 2 === 0 ? '#e3f2fd' : '#f3e5f5'
                }}
              >
                <Avatar 
                  sx={{ 
                    width: 60, 
                    height: 60, 
                    mx: 'auto', 
                    mb: 2, 
                    bgcolor: '#1976d2',
                    fontSize: '2rem',
                    fontWeight: 'bold'
                  }}
                >
                  {item.step}
                </Avatar>
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.desc}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Levels Section */}
      <Box sx={{ bgcolor: 'white', py: 8 }} id="levels">
        <Container maxWidth="lg">
          <Typography variant="h3" align="center" sx={{ fontWeight: 'bold', mb: 2 }}>
            Exploring the Levels
          </Typography>
          <Divider sx={{ width: 100, mx: 'auto', mb: 6, borderWidth: 2, borderColor: '#1976d2' }} />
          
          <Grid container spacing={4}>
            {levels.map((level, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Card sx={{ height: '100%', bgcolor: level.color }}>
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="overline" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                      {level.level}
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2, mt: 1 }}>
                      {level.title}
                    </Typography>
                    <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
                      {level.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Prizes Section */}
      <Container maxWidth="lg" sx={{ py: 8 }} id="prizes">
        <Typography variant="h3" align="center" sx={{ fontWeight: 'bold', mb: 2 }}>
          Prizes & Rewards
        </Typography>
        <Divider sx={{ width: 100, mx: 'auto', mb: 6, borderWidth: 2, borderColor: '#1976d2' }} />
        
        <Grid container spacing={4}>
          {prizes.map((prize, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card 
                sx={{ 
                  height: '100%',
                  textAlign: 'center',
                  transition: 'transform 0.3s',
                  '&:hover': { transform: 'scale(1.05)' }
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <Typography variant="h1" sx={{ mb: 2 }}>
                    {prize.icon}
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                    {prize.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    {prize.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* FAQ Section */}
      <Box sx={{ bgcolor: 'white', py: 8 }}>
        <Container maxWidth="md">
          <Typography variant="h3" align="center" sx={{ fontWeight: 'bold', mb: 2 }}>
            Frequently Asked Questions
          </Typography>
          <Divider sx={{ width: 100, mx: 'auto', mb: 6, borderWidth: 2, borderColor: '#1976d2' }} />
          
          {faqs.map((faq, index) => (
            <Accordion key={index} sx={{ mb: 2 }}>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  {faq.question}
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="body1" color="text.secondary">
                  {faq.answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Container>
      </Box>

      {/* Contact Section */}
      <Container maxWidth="lg" sx={{ py: 8 }} id="contact">
        <Typography variant="h3" align="center" sx={{ fontWeight: 'bold', mb: 2 }}>
          Contact Us
        </Typography>
        <Divider sx={{ width: 100, mx: 'auto', mb: 6, borderWidth: 2, borderColor: '#1976d2' }} />
        
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 4, height: '100%' }}>
              <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
                Get in Touch
              </Typography>
              
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Phone sx={{ mr: 2, color: '#1976d2' }} />
                <Typography variant="body1">+91-9876543210</Typography>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Email sx={{ mr: 2, color: '#1976d2' }} />
                <Typography variant="body1">info@indiaolympiad.com</Typography>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 3 }}>
                <LocationOn sx={{ mr: 2, color: '#1976d2' }} />
                <Typography variant="body1">
                  India Olympiad Headquarters<br />
                  New Delhi, India 110001
                </Typography>
              </Box>

              <Divider sx={{ my: 3 }} />

              <Typography variant="h6" sx={{ mb: 2 }}>Follow Us</Typography>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <IconButton color="primary"><Facebook /></IconButton>
                <IconButton color="primary"><Twitter /></IconButton>
                <IconButton color="primary"><Instagram /></IconButton>
                <IconButton color="primary"><LinkedIn /></IconButton>
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 4 }}>
              <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
                Send us a Message
              </Typography>
              
              <form onSubmit={handleContactSubmit}>
                <TextField
                  fullWidth
                  label="Your Name"
                  variant="outlined"
                  margin="normal"
                  required
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                />
                <TextField
                  fullWidth
                  label="Email Address"
                  type="email"
                  variant="outlined"
                  margin="normal"
                  required
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                />
                <TextField
                  fullWidth
                  label="Phone Number"
                  variant="outlined"
                  margin="normal"
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                />
                <TextField
                  fullWidth
                  label="Message"
                  multiline
                  rows={4}
                  variant="outlined"
                  margin="normal"
                  required
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                />
                <Button 
                  type="submit"
                  variant="contained" 
                  size="large" 
                  fullWidth
                  sx={{ mt: 2, py: 1.5 }}
                >
                  Send Message
                </Button>
              </form>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      {/* Footer */}
      <Box sx={{ bgcolor: '#263238', color: 'white', py: 6 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                India Olympiad
              </Typography>
              <Typography variant="body2" sx={{ mb: 2, opacity: 0.8 }}>
                Empowering students across India to discover their true potential 
                through comprehensive competitive examinations.
              </Typography>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                Quick Links
              </Typography>
              <Typography variant="body2" sx={{ mb: 1, cursor: 'pointer', '&:hover': { color: '#1976d2' } }}>
                About Us
              </Typography>
              <Typography variant="body2" sx={{ mb: 1, cursor: 'pointer', '&:hover': { color: '#1976d2' } }}>
                How to Participate
              </Typography>
              <Typography variant="body2" sx={{ mb: 1, cursor: 'pointer', '&:hover': { color: '#1976d2' } }}>
                Levels & Exams
              </Typography>
              <Typography variant="body2" sx={{ mb: 1, cursor: 'pointer', '&:hover': { color: '#1976d2' } }}>
                Terms & Conditions
              </Typography>
              <Typography variant="body2" sx={{ cursor: 'pointer', '&:hover': { color: '#1976d2' } }}>
                Privacy Policy
              </Typography>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                Subscribe to Newsletter
              </Typography>
              <Typography variant="body2" sx={{ mb: 2, opacity: 0.8 }}>
                Get latest updates and offers
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <TextField
                  size="small"
                  placeholder="Your email"
                  variant="outlined"
                  sx={{ 
                    bgcolor: 'white',
                    borderRadius: 1,
                    flex: 1
                  }}
                />
                <Button variant="contained" color="primary">
                  Subscribe
                </Button>
              </Box>
            </Grid>
          </Grid>
          
          <Divider sx={{ my: 4, bgcolor: 'rgba(255,255,255,0.2)' }} />
          
          <Typography variant="body2" align="center" sx={{ opacity: 0.8 }}>
            © 2025 India Olympiad. All Rights Reserved.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;
