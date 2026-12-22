
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ListShipmentComponent from './components/ListShipmentComponent'
import ShipmentFormComponent from './components/ShipmentFormComponent'

function App() {
  return (
    <BrowserRouter>
      <Header />

      <main className="container mt-4 mb-5">
        <Routes>
          <Route
            path="/"
            element={<ListShipmentComponent />}
          />

          <Route
            path="/add-shipment"
            element={<ShipmentFormComponent />}
          />

          <Route
            path="/update-shipment/:id"
            element={<ShipmentFormComponent />}
          />

          <Route
            path="*"
            element={
              <h2 className="text-center text-danger">
                404 - Page Not Found
              </h2>
            }
          />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  )
}

export default App
