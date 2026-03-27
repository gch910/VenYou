import { Grid } from "@mui/material"
import type { Venue } from "../../types/Venue";
import VenueCard from "./VenueCard";

const mockVenues: Venue[] = [
    {
        id: 1,
        name: 'The Roxy',
        location: 'Los Angeles, CA',
        capacity: 500,
        imageUrl: 'https://placehold.co/400x160',
    },
    {
        id: 2,
        name: 'Blue Note',
        location: 'New York, NY',
        capacity: 200,
        imageUrl: 'https://placehold.co/400x160',
    },
    {
        id: 3,
        name: 'The Fillmore',
        location: 'San Francisco, CA',
        capacity: 1200,
        imageUrl: 'https://placehold.co/400x160',
    },
];


const VenuesList = () => {
    return (
        <Grid container spacing={3}>
            {mockVenues.map((venue) => (
                <Grid key={venue.id} size={{ xs: 12, sm: 6, md: 4 }}>
                    <VenueCard venue={venue} />
                </Grid>
            ))}
        </Grid>
    );
}

export default VenuesList;