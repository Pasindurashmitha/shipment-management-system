
package com.example.shipment_api;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "shipments")
public class Shipment {

    @Id
    private String id;

    private String senderName;
    private String receiverName;
    private String destination;
    private String status;

    public Shipment() {
    }

    public Shipment(String id, String senderName,
                    String receiverName, String destination,
                    String status) {
        this.id = id;
        this.senderName = senderName;
        this.receiverName = receiverName;
        this.destination = destination;
        this.status = status;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getSenderName() {
        return senderName;
    }

    public void setSenderName(String senderName) {
        this.senderName = senderName;
    }

    public String getReceiverName() {
        return receiverName;
    }

    public void setReceiverName(String receiverName) {
        this.receiverName = receiverName;
    }

    public String getDestination() {
        return destination;
    }

    public void setDestination(String destination) {
        this.destination = destination;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
