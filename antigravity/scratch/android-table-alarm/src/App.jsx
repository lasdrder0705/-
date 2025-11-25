import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import DataPage from './pages/DataPage'
import ContactsPage from './pages/ContactsPage'

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<MainLayout />}>
                    <Route index element={<Navigate to="/data" replace />} />
                    <Route path="data" element={<DataPage />} />
                    <Route path="contacts" element={<ContactsPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App
