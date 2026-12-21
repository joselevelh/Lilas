import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './components/HomePage.jsx'
import LookbookDetailPage from './components/LookbookDetailPage.jsx'
import ProductPage from './components/ProductPage.jsx'

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/lookbook/:lookbookName" element={<LookbookDetailPage />} />
                <Route path="/product/:handle" element={<ProductPage />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App
