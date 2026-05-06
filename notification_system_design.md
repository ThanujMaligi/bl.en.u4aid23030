# Stage 1: Priority Inbox Design

## Approach
The Priority Inbox is designed to help users manage high volumes of notifications by surfacing the most critical updates first. Criticality is determined by two main factors:
1.  **Weight-based Priority**: Notifications are categorized into three types, each assigned a numerical weight:
    -   `Placement`: Weight 3 (High)
    -   `Result`: Weight 2 (Medium)
    -   `Event`: Weight 1 (Low)
2.  **Recency**: Within the same priority level, newer notifications (based on `Timestamp`) are shown first.

## Implementation Details
-   **Data Retrieval**: Notifications are fetched from the protected `/evaluation-service/notifications` endpoint.
-   **Sorting Algorithm**: A custom sort function first compares the weights of the notification types. If weights are equal, it compares the timestamps in descending order.
-   **Efficiency**: To maintain the top 10 efficiently as new notifications arrive, we can use a **Min-Heap** of size 10. This ensures that we only keep the 10 highest priority elements, allowing for $O(\log n)$ insertion. For smaller batches or one-off retrievals, a standard sort is sufficient.

## Components
-   **Backend**: A utility script handles API communication and sorting logic.
-   **Logging**: All events are logged using the `logging_middleware`.
