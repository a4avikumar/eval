// Comprehensive dummy technical interview data for testing
const dummyTechnicalInterview = {
  transcript: `Interviewer: Good morning! Let's start with the basics. Can you explain what polymorphism is in object-oriented programming?

Candidate: Good morning! Polymorphism is one of the core principles of OOP. It comes from Greek words meaning "many forms." Essentially, polymorphism allows objects of different types to be treated as instances of the same base type. This enables a single interface to represent different underlying forms.

Interviewer: Great! Can you give me a practical example?

Candidate: Sure! Let's say we have a base class called Animal with a method called makeSound(). We then have derived classes like Dog, Cat, and Bird that inherit from Animal. Each of these classes can override the makeSound() method with their own implementation. So a Dog might bark, a Cat might meow, and a Bird might chirp. When we call makeSound() on any Animal reference, the correct implementation gets called based on the actual object type at runtime.

Interviewer: Excellent explanation. Now, let's move to a coding problem. Can you write a function that finds the longest common substring between two strings?

Candidate: Let me think about this... I'll need to compare all possible substrings. I think a dynamic programming approach would work well here.

function longestCommonSubstring(str1, str2) {
    const dp = Array(str1.length + 1).fill().map(() => Array(str2.length + 1).fill(0));
    let maxLength = 0;
    let endPos = 0;
    
    for (let i = 1; i <= str1.length; i++) {
        for (let j = 1; j <= str2.length; j++) {
            if (str1[i-1] === str2[j-1]) {
                dp[i][j] = dp[i-1][j-1] + 1;
                if (dp[i][j] > maxLength) {
                    maxLength = dp[i][j];
                    endPos = i;
                }
            }
        }
    }
    
    return str1.substring(endPos - maxLength, endPos);
}

Interviewer: Good approach! Can you explain the time and space complexity?

Candidate: The time complexity is O(m*n) where m and n are the lengths of the two strings, because we're iterating through both strings in nested loops. The space complexity is also O(m*n) for the 2D DP array.

Interviewer: What about system design? How would you design a URL shortener like bit.ly?

Candidate: That's a great question! Let me break this down into components. First, I'd need to consider the core requirements: shortening URLs, redirecting short URLs to original URLs, and handling high traffic volume.

For the architecture, I'd use:
1. A load balancer to distribute traffic
2. Application servers to handle requests
3. A database to store URL mappings
4. A cache layer for frequently accessed URLs
5. A URL encoding service to generate short codes

For the database schema, I'd have a table with columns like: id, original_url, short_code, created_at, expires_at, click_count.

For generating short codes, I could use base62 encoding of a unique ID, or a hash function with collision handling.

Interviewer: How would you handle scaling to billions of URLs?

Candidate: For that scale, I'd need to implement database sharding, possibly by hash of the short code. I'd also use CDN for global distribution, implement read replicas for the database, and use distributed caching with Redis clusters. For analytics, I might use a separate data pipeline to avoid impacting the main service performance.

Interviewer: Thank you! That's a comprehensive answer. Do you have any questions for me?

Candidate: Yes, I'm curious about the technology stack your team uses and the types of challenges you're currently working on.`,

  activityLogs: [
    { timestamp: '2025-08-28T10:00:00Z', event: 'Interview started - browser locked in full screen' },
    { timestamp: '2025-08-28T10:02:15Z', event: 'Attempted tab switch blocked by interview platform' },
    { timestamp: '2025-08-28T10:05:30Z', event: 'Code editor opened within interview platform' },
    { timestamp: '2025-08-28T10:08:20Z', event: 'Copy-paste action detected in code editor' },
    { timestamp: '2025-08-28T10:15:45Z', event: 'Browser focus lost - external application opened' },
    { timestamp: '2025-08-28T10:15:50Z', event: 'Browser focus regained - returned to interview' },
    { timestamp: '2025-08-28T10:18:10Z', event: 'Right-click context menu attempted (disabled)' },
    { timestamp: '2025-08-28T10:22:30Z', event: 'Suspicious keyboard shortcuts detected (Ctrl+T, Alt+Tab)' },
    { timestamp: '2025-08-28T10:25:10Z', event: 'Legitimate typing activity in code solution' },
    { timestamp: '2025-08-28T10:28:45Z', event: 'Browser developer tools access attempt blocked' },
    { timestamp: '2025-08-28T10:30:22Z', event: 'Screen recording pause attempted (denied)' },
    { timestamp: '2025-08-28T10:32:15Z', event: 'Multiple rapid click events detected (nervous behavior)' },
    { timestamp: '2025-08-28T10:35:15Z', event: 'Voice input detected - candidate explaining system design' },
    { timestamp: '2025-08-28T10:40:30Z', event: 'External notification popup blocked (email/chat)' },
    { timestamp: '2025-08-28T10:42:30Z', event: 'Interview completed - security log clean' }
  ],

  videoFeatures: [
    { timestamp: '2025-08-28T10:02:00Z', feature: 'Good initial eye contact with camera' },
    { timestamp: '2025-08-28T10:03:30Z', feature: 'Eyes darting left and right - checking for notes/cheat sheets' },
    { timestamp: '2025-08-28T10:08:30Z', feature: 'Confident body language while explaining polymorphism' },
    { timestamp: '2025-08-28T10:12:15Z', feature: 'Looking down frequently - possibly reading from hidden notes' },
    { timestamp: '2025-08-28T10:15:45Z', feature: 'Eyes focused off-screen for 8 seconds - suspicious behavior' },
    { timestamp: '2025-08-28T10:18:12Z', feature: 'Natural hand gestures during technical explanation' },
    { timestamp: '2025-08-28T10:22:00Z', feature: 'Micro-expressions of stress when asked follow-up questions' },
    { timestamp: '2025-08-28T10:25:00Z', feature: 'Deep concentration while coding - legitimate behavior' },
    { timestamp: '2025-08-28T10:28:30Z', feature: 'Brief glance at second monitor (3 seconds)' },
    { timestamp: '2025-08-28T10:30:22Z', feature: 'Fidgeting and looking away during difficult question' },
    { timestamp: '2025-08-28T10:33:45Z', feature: 'Re-engaged and leaning forward during system design' },
    { timestamp: '2025-08-28T10:37:20Z', feature: 'Consistent eye contact - building confidence' },
    { timestamp: '2025-08-28T10:40:10Z', feature: 'Professional demeanor maintained - good recovery' }
  ]
};

export default dummyTechnicalInterview;
