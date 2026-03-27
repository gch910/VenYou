import { AppBar, Button, Toolbar, Typography } from '@mui/material';

const Header = () => {
    return (
        <AppBar
            position="static"
            color="transparent"
            elevation={0}
            sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
            <Toolbar>
                <Typography variant="h6" sx={{ flexGrow: 1 }}>
                    VenYou
                </Typography>
                <Button color="inherit">Login</Button>
                <Button color="inherit" variant="outlined">
                    Sign Up
                </Button>
            </Toolbar>
        </AppBar>
    );
};

export default Header;
