
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  getShipments,
  deleteShipment
} from '../services/ShipmentService'
import type { Shipment } from '../types/Shipment'

function ListShipmentComponent() {
  const [shipments, setShipments] = useState<Shipment[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let ignore = false

    const loadShipments = async () => {
      try {
        const data = await getShipments()

        if (!ignore) {
          setShipments(data)
          setError('')
        }
      } catch {
        if (!ignore) {
          setError('Unable to connect to the server. Please check the backend.')
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadShipments()

    return () => {
      ignore = true
    }
  }, [])

  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this shipment?'
    )

    if (!confirmDelete) {
      return
    }

    try {
      await deleteShipment(id)

      setShipments((previousShipments) =>
        previousShipments.filter((shipment) => shipment.id !== id)
      )

      setError('')
    } catch {
      setError('Failed to delete shipment. Please try again.')
    }
  }

  if (loading) {
    return <p className="text-center">Loading shipments...</p>
  }

  return (
    <div className="container mt-4 mb-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Shipment List</h2>

        <Link to="/add-shipment" className="btn btn-primary">
          Add Shipment
        </Link>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {!error && (
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>Sender</th>
              <th>Receiver</th>
              <th>Destination</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {shipments.map((shipment) => (
              <tr key={shipment.id}>
                <td>{shipment.senderName}</td>
                <td>{shipment.receiverName}</td>
                <td>{shipment.destination}</td>
                <td>{shipment.status}</td>
                <td>
                  <Link
                    to={`/update-shipment/${shipment.id}`}
                    className="btn btn-warning btn-sm me-2"
                  >
                    Update
                  </Link>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(shipment.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {shipments.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center">
                  No shipments available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default ListShipmentComponent
