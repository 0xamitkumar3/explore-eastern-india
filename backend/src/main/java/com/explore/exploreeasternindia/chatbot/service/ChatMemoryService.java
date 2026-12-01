
package com.explore.exploreeasternindia.chatbot.service;

import org.springframework.ai.session.SessionService;
import org.springframework.ai.session.CreateSessionRequest;
import org.springframework.ai.chat.messages.UserMessage;
import org.springframework.ai.chat.messages.AssistantMessage;
import org.springframework.ai.chat.messages.Message;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ChatMemoryService {

    private static final int MAX_HISTORY_MESSAGES = 4;
    private static final int MAX_MESSAGE_LENGTH = 500;

    private final SessionService sessionService;

    public ChatMemoryService(SessionService sessionService) {
        this.sessionService = sessionService;
    }

    public void createSessionIfNotExists(String conversationId) {
        sessionService.findOrCreate(
                CreateSessionRequest.builder()
                        .id(conversationId)
                        .build()
        );
    }

    public void saveUserMessage(String conversationId, String message) {
        sessionService.appendMessage(
                conversationId,
                new UserMessage(message)
        );
    }

    public void saveAssistantMessage(
            String conversationId,
            String response) {

        sessionService.appendMessage(
                conversationId,
                new AssistantMessage(response)
        );
    }

    public void saveConversation(
            String conversationId,
            String userMessage,
            String assistantResponse) {

        createSessionIfNotExists(conversationId);
        saveUserMessage(conversationId, userMessage);
        saveAssistantMessage(conversationId, assistantResponse);
    }

    public String getRecentConversationHistory(String conversationId) {

        List<Message> messages =
                sessionService.getMessages(conversationId);

        if (messages == null || messages.isEmpty()) {
            return "";
        }

        int startIndex = Math.max(
                0,
                messages.size() - MAX_HISTORY_MESSAGES
        );

        StringBuilder history = new StringBuilder();

        for (int i = startIndex; i < messages.size(); i++) {

            Message message = messages.get(i);

            String messageText = message.getText();

            if (messageText == null || messageText.isBlank()) {
                continue;
            }

            if (messageText.length() > MAX_MESSAGE_LENGTH) {
                messageText = messageText.substring(
                        0,
                        MAX_MESSAGE_LENGTH
                ) + "...";
            }

            history.append(message.getMessageType())
                    .append(": ")
                    .append(messageText)
                    .append("\n");
        }

        return history.toString();
    }
}
