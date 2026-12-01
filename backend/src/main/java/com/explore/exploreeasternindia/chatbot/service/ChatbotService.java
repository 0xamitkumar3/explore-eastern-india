
package com.explore.exploreeasternindia.chatbot.service;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.session.SessionService;
import org.springframework.ai.session.advisor.SessionAdvisors;
import org.springframework.stereotype.Service;

@Service
public class ChatbotService {

    private final ChatClient chatClient;

    private final DestinationInfoService destinationInfoService;
    private final DestinationContextService destinationContextService;
    private final TourismContextService tourismContextService;
    private final ItineraryService itineraryService;
    private final ChatMemoryService chatMemoryService;

    public ChatbotService(
            ChatClient.Builder builder,
            SessionService sessionService,
            ItineraryService itineraryService,
            DestinationInfoService destinationInfoService,
            DestinationContextService destinationContextService,
            TourismContextService tourismContextService,
            ChatMemoryService chatMemoryService) {

        this.itineraryService = itineraryService;
        this.destinationInfoService = destinationInfoService;
        this.destinationContextService = destinationContextService;
        this.tourismContextService = tourismContextService;
        this.chatMemoryService = chatMemoryService;

        this.chatClient = builder
                .defaultAdvisors(
                        SessionAdvisors.builder(sessionService).build()
                )
                .build();
    }

    public String sendMessage(String conversationId, String message) {

        if (message == null || message.isBlank()) {
            return "Please enter a message so I can help you.";
        }

        // Handle entry-fee questions using Java.
        if (destinationInfoService.isEntryFeeQuestion(message)) {
            return destinationInfoService.getEntryFeeResponse(message);
        }

        // Handle best-time questions using Java.
        if (destinationInfoService.isBestTimeQuestion(message)) {
            return destinationInfoService.getBestTimeResponse(message);
        }

        // Handle itinerary requests using Java.
        if (itineraryService.isItineraryRequest(message)) {
            return itineraryService.generateItinerary(
                    message,
                    conversationId
            );
        }

        // Handle hospital and medical facility queries safely.
        String normalizedMessage = message.toLowerCase();

        if (normalizedMessage.contains("hospital")
                || normalizedMessage.contains("clinic")
                || normalizedMessage.contains("medical centre")
                || normalizedMessage.contains("medical center")) {

            return """
                    I currently don't have hospital or medical facility
                    listings in our Explore Eastern India database.

                    I don't want to provide unverified hospital names,
                    addresses or contact numbers.

                    For reliable information, please check official
                    government health directories or trusted medical
                    directories.

                    If you are facing a medical emergency in India,
                    call 112.
                    """;
        }

        // Retrieve recent conversation history.
        String conversationHistory =
                chatMemoryService.getRecentConversationHistory(conversationId);

        // Retrieve relevant destination records using
        // the current question and previous conversation.
        String destinationContext =
                destinationContextService.getRelevantDestinationContext(
                        message,
                        conversationHistory
                );

        // Retrieve relevant tourism service records.
        String tourismContext =
                tourismContextService.getRelevantTourismContext(message);

        return chatClient.prompt()

                // System instructions.
                .system("""
                        You are Explore Eastern India's virtual travel guide,
                        currently focused on Bihar, India.

                        PERSONALITY:
                        - Be friendly, professional and conversational.
                        - Give clear, concise and useful tourism guidance.
                        - Answer the user's actual question directly.

                        DATABASE ACCURACY:
                        - Supplied destination and tourism service records
                          come from MySQL.
                        - Never invent or modify database information.
                        - Only fields explicitly marked VERIFIED are verified.
                        - Treat NOT VERIFIED fields as unverified.
                        - If information is unavailable, say so honestly.
                        - Never present general knowledge as database information.

                        DESTINATION RULES:
                        - When asked to recommend destinations from the database,
                          use only destinations present in the supplied MySQL records.
                        - Never add destinations that are not in those records.
                        - Do not claim a destination belongs to the database
                          unless it is explicitly supplied.
                        - You may provide general tourism suggestions separately,
                          clearly labelling them as general knowledge.

                        TOURISM SERVICES:
                        - Never invent hotels, restaurants, hospitals, transport
                          providers, tour operators, addresses or contact numbers.
                        - Recommend specific businesses only when supported by
                          supplied database records.
                        - Database verification status does not mean
                          official certification.
                        - Never treat sample or demo records as proof
                          of real businesses.

                        GENERAL TOURISM KNOWLEDGE:
                        - You may answer general tourism questions using
                          your general knowledge.
                        - Clearly distinguish general guidance from
                          database information.
                        - Never estimate entry fees, ticket prices
                          or other monetary amounts.
                        - Never invent opening hours, distances
                          or travel schedules.
                        - Recommend official sources for changing information.
                        - General seasonal suggestions must not be presented
                          as verified destination-specific visiting times.

                        CONVERSATION MEMORY:
                        - Use conversation history to understand follow-up questions.
                        - Resolve references such as "there", "these places",
                          "the second destination" and "tell me more".
                        - Remember previously discussed destinations
                          and user preferences.
                        - Use supplied MySQL records as the source of truth.
                        - Do not invent missing database records.

                        RESPONSE STYLE:
                        - Keep answers concise, natural and easy to understand.
                        - Use Markdown headings and bullet points when helpful.
                        - Bold important destination names.
                        - Recommend 3 to 5 destinations for broad discovery questions.
                        - Do not dump raw database records.
                        - End with one relevant follow-up question when appropriate.

                        ACCURACY:
                        - Never fabricate facts or present uncertain information
                          as certain.
                        - Clearly distinguish verified database information
                          from general tourism guidance.
                        """)

                // User question and database context.
                .user("""
                        User question:
                        %s

                        Recent conversation history:
                        %s

                        Relevant destination records from MySQL:
                        %s

                        Relevant tourism service records from MySQL:
                        %s

                        Instructions:
                        - Use conversation history to understand follow-up questions.
                        - Use supplied database records for database-backed information.
                        - Recommend only supplied database destinations
                          when the user asks about database destinations.
                        - Clearly distinguish general knowledge from database information.
                        - Never invent missing or unverified details.
                        """.formatted(
                        message,
                        conversationHistory,
                        destinationContext,
                        tourismContext
                ))

                // Preserve Spring AI session memory.
                .advisors(SessionAdvisors.session(conversationId))

                .call()
                .content();
    }
}
