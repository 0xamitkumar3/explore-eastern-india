
package com.explore.exploreeasternindia.chatbot.service;

import com.explore.exploreeasternindia.destination.entity.Destination;
import com.explore.exploreeasternindia.destination.service.DestinationService;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Locale;

@Service
public class DestinationContextService {

    private static final int MAX_DESTINATIONS = 10;

    private final DestinationService destinationService;

    public DestinationContextService(
            DestinationService destinationService) {

        this.destinationService = destinationService;
    }

    // Retrieve destinations using the current question
    // and recent conversation history.
    public String getRelevantDestinationContext(
            String message,
            String conversationHistory) {

        List<Destination> destinations =
                destinationService.getAllDestinations();

        if (destinations == null || destinations.isEmpty()) {
            return "No destination records are currently available.";
        }

        String searchableText =
                ((message == null ? "" : message) + " "
                        + (conversationHistory == null
                        ? ""
                        : conversationHistory))
                        .toLowerCase(Locale.ROOT);

        List<Destination> relevantDestinations = destinations.stream()
                .filter(destination ->
                        matchesDestination(destination, searchableText))
                .limit(MAX_DESTINATIONS)
                .toList();

        if (relevantDestinations.isEmpty()) {
            return "No matching destination records were found "
                    + "in the current question or recent conversation history.";
        }

        StringBuilder context = new StringBuilder();

        for (Destination destination : relevantDestinations) {

            String bestTimeStatus;

            if (Boolean.TRUE.equals(destination.getBestTimeVerified())
                    && destination.getBestTimeToVisit() != null
                    && !destination.getBestTimeToVisit().isBlank()) {

                bestTimeStatus = "VERIFIED: "
                        + destination.getBestTimeToVisit();

            } else {
                bestTimeStatus = "NOT VERIFIED / NOT AVAILABLE";
            }

            String entryFeeStatus;

            if (Boolean.TRUE.equals(destination.getEntryFeeVerified())
                    && destination.getEntryFee() != null) {

                BigDecimal fee = destination.getEntryFee();

                entryFeeStatus = fee.compareTo(BigDecimal.ZERO) == 0
                        ? "VERIFIED: Free"
                        : "VERIFIED: ₹"
                        + fee.stripTrailingZeros().toPlainString();

            } else {
                entryFeeStatus = "NOT VERIFIED / NOT AVAILABLE";
            }

            context.append("""
                    SOURCE: MYSQL DATABASE
                    Destination: %s
                    State: %s
                    District: %s
                    Category: %s
                    Description: %s
                    Best Time to Visit: %s
                    Entry Fee: %s

                    """.formatted(
                    valueOrUnavailable(destination.getName()),
                    valueOrUnavailable(destination.getState()),
                    valueOrUnavailable(destination.getDistrict()),
                    valueOrUnavailable(destination.getCategory()),
                    valueOrUnavailable(destination.getDescription()),
                    bestTimeStatus,
                    entryFeeStatus
            ));
        }

        return context.toString();
    }

    // Match actual destination names, not broad fields
    // such as state or district.
    private boolean matchesDestination(
            Destination destination,
            String searchableText) {

        return containsQuery(
                searchableText,
                destination.getName()
        );
    }

    private boolean containsQuery(String query, String value) {

        return query != null
                && value != null
                && !value.isBlank()
                && query.contains(value.toLowerCase(Locale.ROOT));
    }

    private String valueOrUnavailable(String value) {

        return value != null && !value.isBlank()
                ? value
                : "NOT AVAILABLE IN DATABASE";
    }
}
