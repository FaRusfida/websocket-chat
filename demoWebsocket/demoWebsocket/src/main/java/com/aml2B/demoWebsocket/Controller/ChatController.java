package com.aml2B.demoWebsocket.Controller;

import com.aml2B.demoWebsocket.Model.Message;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

@Controller
public class ChatController {

    @MessageMapping("/chat")
    @SendTo("/topic/messages")
    public Message sendMessage(Message message) {

        // Log the message on server
        if ("TEXT".equals(message.getType())) {
            System.out.println("[TEXT] " + message.getSender() + ": " + message.getContent());
        }
        else if ("IMAGE".equals(message.getType())) {
            System.out.println("[IMAGE] " + message.getSender() + " sent an image: " + message.getFileUrl());
        }
        else if ("AUDIO".equals(message.getType())) {
            System.out.println("[AUDIO] " + message.getSender() + " sent a voice message: " + message.getFileUrl());
        }

        return message;   // Broadcast to all clients
    }
}