import { Card, CardContent, CardMedia, Typography } from '@mui/material';
import type { Venue } from '../../types/Venue';

interface VenueCardProps {
    venue: Venue;
}

const VenueCard = ({ venue }: VenueCardProps) => {
    return (
        <Card>
            <CardMedia
                component={'img'}
                height={'160'}
                image={venue.imageUrl}
                alt={venue.name}
            />
            <CardContent>
                <Typography variant="h6">{venue.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                    {venue.location}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Capacity: {venue.capacity}
                </Typography>
            </CardContent>
        </Card>
    );
};

export default VenueCard;
