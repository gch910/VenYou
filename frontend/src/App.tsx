import { BrowserRouter, Route, Routes } from 'react-router';
import HomePage from './pages/HomePage';
import Header from './components/Header';
import VenuesPage from './pages/VenuesPage';

function App() {
    return (
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/venues" element={<VenuesPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
