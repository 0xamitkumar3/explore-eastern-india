
package com.explore.exploreeasternindia.chatbot.service;

import com.explore.exploreeasternindia.tourismservice.entity.TourismService;
import com.explore.exploreeasternindia.tourismservice.service.TourismServiceService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Locale;

@Service
public class TourismContextService {

    private static final int MAX_SERVICES = 5;

    private final TourismServiceService tourismServiceService;

    public TourismContextService(
            TourismServiceService tourismServiceService) {

        this.tourismServiceService = tourismServiceService;
    }

    // Retrieve only tourism services relevant to the user's question.
    public String getRelevantTourismContext(String message) {

        List<TourismService> services =
                tourismServiceService.getAllServices();

        if (services.isEmpty()) {
            return "No tourism service records are currently available.";
        }

        String query = message == null
                ? ""
                : message.toLowerCase(Locale.ROOT);

        List<TourismService> relevantServices = services.stream()
                .filter(service -> matchesService(service, query))
                .limit(MAX_SERVICES)
                .toList();

        if (relevantServices.isEmpty()) {
            return "No directly matching tourism service records "
                    + "were found for this question.";
        }

        StringBuilder context = new StringBuilder();

        for (TourismService service : relevantServices) {

            String verificationStatus =
                    Boolean.TRUE.equals(service.getVerified())
                            ? "VERIFIED"
                            : "NOT VERIFIED";

            context.append("""
                    SOURCE: MYSQL TOURISM SERVICES DATABASE
                    Name: %s
                    Category: %s
                    State: %s
                    District: %s
                    Address: %s
                    Contact Number: %s
                    Description: %s
                    Verification Status: %s

                    """.formatted(
                    valueOrUnavailable(service.getName()),
                    valueOrUnavailable(service.getCategory()),
                    valueOrUnavailable(service.getState()),
                    valueOrUnavailable(service.getDistrict()),
                    valueOrUnavailable(service.getAddress()),
                    valueOrUnavailable(service.getContactNumber()),
                    valueOrUnavailable(service.getDescription()),
                    verificationStatus
            ));
        }

        return context.toString();
    }

    private boolean matchesService(
            TourismService service,
            String query
    ) {

        if (query.isBlank()) {
            return false;
        }

        return containsQuery(query, service.getName())
                || containsQuery(query, service.getCategory())
                || containsQuery(query, service.getState())
                || containsQuery(query, service.getDistrict())
                || containsQuery(query, service.getAddress());
    }

    private boolean containsQuery(String query, String value) {

        return value != null
                && !value.isBlank()
                && query.contains(value.toLowerCase(Locale.ROOT));
    }

    private String valueOrUnavailable(String value) {

        return value != null && !value.isBlank()
                ? value
                : "NOT AVAILABLE";
    }
}
