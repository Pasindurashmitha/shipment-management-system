
import axios from 'axios'
import type { Shipment, ShipmentInput } from '../types/Shipment'

const API_URL = 'http://localhost:8080/api/shipments'

// Get all shipments
export const getShipments = async (): Promise<Shipment[]> => {
  const response = await axios.get<Shipment[]>(API_URL)
  return response.data
}

// Add a new shipment
export const addShipment = async (
  shipment: ShipmentInput
): Promise<Shipment> => {
  const response = await axios.post<Shipment>(API_URL, shipment)
  return response.data
}

// Get shipment by ID
export const getShipmentById = async (
  id: string
): Promise<Shipment> => {
  const response = await axios.get<Shipment>(`${API_URL}/${id}`)
  return response.data
}

// Update shipment
export const updateShipment = async (
  id: string,
  shipment: ShipmentInput
): Promise<Shipment> => {
  const response = await axios.put<Shipment>(
    `${API_URL}/${id}`,
    shipment
  )
  return response.data
}

// Delete shipment
export const deleteShipment = async (id: string): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`)
}
