const axios = require('axios');
const fs = require('fs');

// Load credentials
const credentials = JSON.parse(fs.readFileSync('../credentials.json', 'utf8'));
const token = credentials.access_token;

const WEIGHTS = {
    'Placement': 3,
    'Result': 2,
    'Event': 1
};

async function getPriorityNotifications(n = 10) {
    try {
        console.log("Fetching notifications...");
        const response = await axios.get('http://20.207.122.201/evaluation-service/notifications', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        const notifications = response.data.notifications;

        // Sorting logic: Weight (desc) then Timestamp (desc)
        const sorted = notifications.sort((a, b) => {
            const weightA = WEIGHTS[a.Type] || 0;
            const weightB = WEIGHTS[b.Type] || 0;

            if (weightA !== weightB) {
                return weightB - weightA;
            }

            return new Date(b.Timestamp) - new Date(a.Timestamp);
        });

        const topN = sorted.slice(0, n);
        
        console.log(`\nTop ${n} Priority Notifications:`);
        console.table(topN.map(n => ({
            Type: n.Type,
            Message: n.Message,
            Timestamp: n.Timestamp
        })));

        return topN;
    } catch (error) {
        console.error("Error fetching notifications:", error.response ? error.response.data : error.message);
    }
}

getPriorityNotifications(10);
