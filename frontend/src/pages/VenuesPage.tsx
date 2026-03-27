import { Box, Button, Container, Stack, Typography } from '@mui/material';
import VenuesList from '../components/Venues/VenuesList';
import { useNavigate } from 'react-router';

const VenuesPage = () => {
    const navigate = useNavigate();
    
    return (
        <Box sx={{ bgcolor: 'primary.main', py: 4 }}>
            <Container>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                    <Typography variant="h4">Browse Venues</Typography>
                    <Button color="inherit" onClick={() => navigate('/')}>Back to Home</Button>
                </Stack>
                <VenuesList />
            </Container>
        </Box>
    );
};

export default VenuesPage;
