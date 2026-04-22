package com.aml2B.demoWebsocket.Model;

public class Message {

    private String sender;
    private String content;
    private String type;        // "TEXT", "IMAGE", "AUDIO"
    private String fileUrl;     // URL for image or audio file

    // Default Constructor
    public Message() {}

    // Parameterized Constructor
    public Message(String sender, String content, String type, String fileUrl) {
        this.sender = sender;
        this.content = content;
        this.type = type;
        this.fileUrl = fileUrl;
    }

    // Getters and Setters
    public String getSender() {
        return sender;
    }

    public void setSender(String sender) {
        this.sender = sender;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getFileUrl() {
        return fileUrl;
    }

    public void setFileUrl(String fileUrl) {
        this.fileUrl = fileUrl;
    }
}