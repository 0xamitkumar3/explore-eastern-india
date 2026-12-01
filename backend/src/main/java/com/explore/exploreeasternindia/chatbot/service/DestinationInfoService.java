
package com.explore.exploreeasternindia.chatbot.service;

import com.explore.exploreeasternindia.destination.entity.Destination;
import com.explore.exploreeasternindia.destination.service.DestinationService;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Locale;
import java.util.stream.Collectors;

@Service
public class DestinationInfoService {

    private final DestinationService destinationService;

    public DestinationInfoService(DestinationService destinationService) {
        this.destinationService = destinationService;
    }

    public boolean isEntryFeeQuestion(String message) {
        if (message == null) return false;

        String keyword = message.toLowerCase(Locale.ROOT);

        return keyword.contains("entry fee")
                || keyword.contains("ticket price")
                || keyword.contains("admission fee")
                || keyword.contains("entrance fee")
                || keyword.contains("entry charge")
                || keyword.contains("ticket cost")
                || keyword.contains("how much")
                || keyword.contains("is it free")
                || keyword.contains("are they free")
                || keyword.contains("cost to enter");
    }

    public boolean isBestTimeQuestion(String message) {
        if (message == null) return false;

        String keyword = message.toLowerCase(Locale.ROOT);

        return keyword.contains("best time")
                || keyword.contains("when to visit")
                || keyword.contains("when should i visit")
                || keyword.contains("best season")
                || keyword.contains("which season")
                || keyword.contains("which month")
                || keyword.contains("months to visit")
                || keyword.contains("ideal time")
                || keyword.contains("time to visit");
    }

    private List<Destination> findMentionedDestinations(String message) {

        if (message == null || message.isBlank()) {
            return List.of();
        }

        String keyword = message.toLowerCase(Locale.ROOT);

        return destinationService.getAllDestinations()
                .stream()
                .filter(destination -> {
                    String name = destination.getName();

                    if (name == null || name.isBlank()) {
                        return false;
                    }

                    String normalizedName = name.toLowerCase(Locale.ROOT);

                    // Match complete name or individual meaningful words.
                    if (keyword.contains(normalizedName)) {
                        return true;
                    }

                    return normalizedName.split("\\s+").length > 1
                            && normalizedName.split("\\s+").length <= 3
                            && normalizedName.split("\\s+")[0].length() >= 4
                            && keyword.contains(normalizedName.split("\\s+")[0]);
                })
                .toList();
    }

    public String getEntryFeeResponse(String message) {

        List<Destination> destinations =
                findMentionedDestinations(message);

        if (destinations.isEmpty()) {
            return "I don't currently have verified entry-fee information. "
                    + "Please specify the destination you want to know about.";
        }

        return destinations.stream()
                .map(destination -> {

                    if (!Boolean.TRUE.equals(destination.getEntryFeeVerified())) {
                        return destination.getName()
                                + ": Entry-fee information is currently "
                                + "unverified. I cannot confirm whether "
                                + "the destination is free or paid.";
                    }

                    BigDecimal fee = destination.getEntryFee();

                    if (fee == null) {
                        return destination.getName()
                                + ": Verified entry-fee information "
                                + "is currently unavailable.";
                    }

                    if (fee.compareTo(BigDecimal.ZERO) == 0) {
                        return destination.getName()
                                + ": Verified as having no entry fee.";
                    }

                    return destination.getName()
                            + ": Verified entry fee is ₹"
                            + fee.stripTrailingZeros().toPlainString()
                            + ".";
                })
                .collect(Collectors.joining("\n"));
    }

    public String getBestTimeResponse(String message) {

        List<Destination> destinations =
                findMentionedDestinations(message);

        if (destinations.isEmpty()) {
            return "I couldn't identify that destination in our database. "
                    + "Please check the destination name.";
        }

        return destinations.stream()
                .map(destination -> {

                    if (!Boolean.TRUE.equals(destination.getBestTimeVerified())) {
                        return destination.getName()
                                + ": Best time to visit is currently "
                                + "unverified or unavailable in our database. "
                                + "Please check official tourism sources.";
                    }

                    String bestTime = destination.getBestTimeToVisit();

                    if (bestTime == null || bestTime.isBlank()) {
                        return destination.getName()
                                + ": Verified visiting-time information "
                                + "is currently unavailable.";
                    }

                    return destination.getName()
                            + ": Verified best time to visit is "
                            + bestTime + ".";
                })
                .collect(Collectors.joining("\n"));
    }
}
