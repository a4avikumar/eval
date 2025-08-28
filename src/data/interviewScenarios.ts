// Different interview scenarios for various developer roles

export const juniorWebDeveloperInterview = {
  interviewDomain: 'junior-web-developer' as const,
  experienceLevel: 'junior' as const,
  transcript: `Interviewer: Hi! Let's start with some basic web development questions. Can you explain the difference between  videoFeatures: [
    { timestamp: '2025-08-28T16:02:00Z', feature: 'Excellent eye contact and professional presence' },
    { timestamp: '2025-08-28T16:04:30Z', feature: 'Confident body language - leaning forward when engaged' },
    { timestamp: '2025-08-28T16:07:30Z', feature: 'Natural thinking pause - eyes looking up briefly' },
    { timestamp: '2025-08-28T16:10:20Z', feature: 'Animated explanation with appropriate hand gestures' },
    { timestamp: '2025-08-28T16:14:20Z', feature: 'Brief glance at second monitor - checking architecture notes' },
    { timestamp: '2025-08-28T16:14:25Z', feature: 'Immediately returned attention to camera' },
    { timestamp: '2025-08-28T16:18:15Z', feature: 'Passionate expression when discussing mentoring' },
    { timestamp: '2025-08-28T16:21:45Z', feature: 'Reflective posture - hand on chin during complex question' },
    { timestamp: '2025-08-28T16:25:10Z', feature: 'Eyes scanning up-right - accessing memory for past experience' },
    { timestamp: '2025-08-28T16:27:40Z', feature: 'Maintained composure during challenging technical question' },
    { timestamp: '2025-08-28T16:30:50Z', feature: 'Genuine smile when discussing continuous learning' },
    { timestamp: '2025-08-28T16:32:50Z', feature: 'Professional and engaging throughout - no suspicious behavior' }
  ]SS, and JavaScript?

Candidate: Sure! HTML is the markup language that structures the content of web pages. It defines elements like headings, paragraphs, links, and images. CSS is responsible for styling and layout - it controls how HTML elements look, including colors, fonts, positioning, and responsive design. JavaScript adds interactivity and dynamic behavior to web pages.

Interviewer: Good! Can you show me how you would create a simple responsive navigation bar?

Candidate: I'd start with HTML structure:
<nav>
  <ul class="nav-menu">
    <li><a href="#home">Home</a></li>
    <li><a href="#about">About</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
  <div class="hamburger">☰</div>
</nav>

Then CSS for styling and responsiveness:
.nav-menu {
  display: flex;
  list-style: none;
}
@media (max-width: 768px) {
  .nav-menu {
    display: none;
    flex-direction: column;
  }
  .hamburger {
    display: block;
    cursor: pointer;
  }
}

And JavaScript for the toggle functionality:
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

Interviewer: That's a solid approach! What's the difference between let, const, and var in JavaScript?

Candidate: Great question! var has function scope and can be redeclared, but it's generally avoided now. let has block scope and can be reassigned but not redeclared in the same scope. const also has block scope but can't be reassigned after declaration. I usually use const by default, and let when I need to reassign values.

Interviewer: How would you center a div both horizontally and vertically?

Candidate: There are several ways! My preferred modern approach is using flexbox:
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

Or using CSS Grid:
.container {
  display: grid;
  place-items: center;
  height: 100vh;
}

The older method would be using position absolute with transform:
.centered {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

Interviewer: Excellent! Do you have experience with any JavaScript frameworks?

Candidate: Yes, I've been learning React! I understand the concept of components, props, and state. I've built a few small projects like a todo list and a weather app. I'm still getting comfortable with hooks like useState and useEffect, but I find React's component-based approach really intuitive.

Interviewer: What questions do you have for me?

Candidate: I'd love to know what technologies the team uses daily and what kind of projects I'd be working on as a junior developer.`,

  activityLogs: [
    { timestamp: '2025-08-28T14:00:00Z', event: 'Interview started' },
    { timestamp: '2025-08-28T14:01:15Z', event: 'Browser tab switch detected - switched to stackoverflow.com' },
    { timestamp: '2025-08-28T14:01:18Z', event: 'Browser tab returned to interview' },
    { timestamp: '2025-08-28T14:02:30Z', event: 'Code editor opened in interview tab' },
    { timestamp: '2025-08-28T14:03:45Z', event: 'Copy action detected in browser' },
    { timestamp: '2025-08-28T14:05:15Z', event: 'Paste action detected in code editor' },
    { timestamp: '2025-08-28T14:06:22Z', event: 'New browser window opened' },
    { timestamp: '2025-08-28T14:06:25Z', event: 'Browser window closed' },
    { timestamp: '2025-08-28T14:08:45Z', event: 'Multiple rapid tab switches detected (5 switches in 10 seconds)' },
    { timestamp: '2025-08-28T14:09:10Z', event: 'External application focus detected (possibly IDE or text editor)' },
    { timestamp: '2025-08-28T14:09:35Z', event: 'Focus returned to browser interview tab' },
    { timestamp: '2025-08-28T14:12:20Z', event: 'Browser zoom level changed to 150%' },
    { timestamp: '2025-08-28T14:15:10Z', event: 'Right-click context menu opened' },
    { timestamp: '2025-08-28T14:18:00Z', event: 'Interview completed successfully' }
  ],

  videoFeatures: [
    { timestamp: '2025-08-28T14:01:00Z', feature: 'Eyes focused on screen - good attention' },
    { timestamp: '2025-08-28T14:01:20Z', feature: 'Eyes moved left - possibly looking at second monitor' },
    { timestamp: '2025-08-28T14:02:10Z', feature: 'Reading behavior detected - scanning text quickly' },
    { timestamp: '2025-08-28T14:03:30Z', feature: 'Normal eye contact with interviewer via camera' },
    { timestamp: '2025-08-28T14:04:15Z', feature: 'Eyes looking down and to the right - possibly reading from notes' },
    { timestamp: '2025-08-28T14:06:00Z', feature: 'Suspicious eye movement - rapid scanning off-screen' },
    { timestamp: '2025-08-28T14:07:30Z', feature: 'Head turned away from camera for 5 seconds' },
    { timestamp: '2025-08-28T14:10:15Z', feature: 'Typing behavior - looking at keyboard frequently' },
    { timestamp: '2025-08-28T14:11:45Z', feature: 'Eyes consistently looking left of screen - possible second device' },
    { timestamp: '2025-08-28T14:13:20Z', feature: 'Normal engagement - nodding and making eye contact' },
    { timestamp: '2025-08-28T14:14:50Z', feature: 'Facial expression shows concentration and thinking' },
    { timestamp: '2025-08-28T14:16:30Z', feature: 'Brief glance away from screen (2 seconds) - normal behavior' },
    { timestamp: '2025-08-28T14:17:00Z', feature: 'Confident body language - hands gesturing while explaining' }
  ]
};

export const backendDeveloperInterview = {
  interviewDomain: 'backend-developer' as const,
  experienceLevel: 'mid' as const,
  transcript: `Interviewer: Let's discuss backend development. Can you explain the difference between REST and GraphQL APIs?

Candidate: REST is an architectural style that uses standard HTTP methods and follows resource-based URLs. Each endpoint represents a specific resource, and you get a fixed data structure. GraphQL is a query language where clients can request exactly the data they need through a single endpoint. REST can lead to over-fetching or under-fetching, while GraphQL gives more precise control over data retrieval.

Interviewer: How would you design a database schema for a blog system?

Candidate: I'd start with these main entities:
- Users table: id, username, email, password_hash, created_at, updated_at
- Posts table: id, user_id, title, content, slug, status, created_at, updated_at
- Categories table: id, name, description
- post_categories table: post_id, category_id (many-to-many relationship)
- Comments table: id, post_id, user_id, content, parent_id (for nested comments), created_at

I'd add indexes on frequently queried columns like user_id, post_id, and created_at for performance.

Interviewer: How do you handle authentication and authorization in your applications?

Candidate: For authentication, I typically use JWT tokens. The flow would be: user logs in with credentials, server validates and returns a JWT, client stores it and sends it in the Authorization header for subsequent requests. For authorization, I implement role-based access control (RBAC) with middleware that checks user permissions before allowing access to resources.

For sensitive applications, I might use refresh tokens to limit JWT exposure time, and always hash passwords with bcrypt before storing them.

Interviewer: Describe how you would implement rate limiting for an API.

Candidate: I'd use a sliding window or token bucket algorithm. A simple approach would be to store request counts in Redis with expiration times. For each request, I'd check the current count for the client IP or user ID, increment it, and reject the request if it exceeds the limit.

For example, using Redis:
- Key: "rate_limit:user_123"
- Value: request count
- TTL: time window (like 60 seconds for per-minute limiting)

I'd also implement different limits for different endpoints and user tiers, and return appropriate HTTP status codes (429 Too Many Requests) with retry-after headers.

Interviewer: How would you optimize a slow database query?

Candidate: First, I'd analyze the query execution plan to understand what's happening. Common optimizations include:
1. Adding appropriate indexes on frequently queried columns
2. Avoiding SELECT * and only fetching needed columns
3. Using LIMIT for pagination instead of loading all records
4. Optimizing JOINs and considering denormalization if needed
5. Using database-specific features like query caching
6. For complex queries, I might break them into smaller queries or use materialized views

I'd also monitor query performance and use tools like slow query logs to identify bottlenecks.

Interviewer: What's your approach to error handling and logging?

Candidate: I believe in structured logging with consistent levels (ERROR, WARN, INFO, DEBUG). I use correlation IDs to track requests across services. For error handling, I implement global exception handlers that catch unhandled errors, log them properly, and return user-friendly error messages without exposing internal details.

I also use monitoring tools like Sentry for error tracking and set up alerts for critical issues. For APIs, I return consistent error response formats with proper HTTP status codes.`,

  activityLogs: [
    { timestamp: '2025-08-28T15:00:00Z', event: 'Interview started' },
    { timestamp: '2025-08-28T15:02:10Z', event: 'Browser tab switch to github.com detected' },
    { timestamp: '2025-08-28T15:02:15Z', event: 'Returned to interview tab' },
    { timestamp: '2025-08-28T15:03:20Z', event: 'No suspicious activity - focused on interview' },
    { timestamp: '2025-08-28T15:07:45Z', event: 'Screen sharing initiated for diagram drawing' },
    { timestamp: '2025-08-28T15:08:30Z', event: 'External drawing application opened (Excalidraw)' },
    { timestamp: '2025-08-28T15:09:45Z', event: 'Screen sharing stopped' },
    { timestamp: '2025-08-28T15:12:10Z', event: 'Browser navigation to documentation site blocked' },
    { timestamp: '2025-08-28T15:12:15Z', event: 'User attempted to open new tab (blocked)' },
    { timestamp: '2025-08-28T15:16:30Z', event: 'Copy-paste activity in text field (legitimate note-taking)' },
    { timestamp: '2025-08-28T15:18:45Z', event: 'Keyboard shortcut Alt+Tab detected (application switching)' },
    { timestamp: '2025-08-28T15:18:50Z', event: 'Application focus returned to browser' },
    { timestamp: '2025-08-28T15:20:15Z', event: 'Full screen mode enabled for interview' },
    { timestamp: '2025-08-28T15:24:00Z', event: 'Interview completed - no major violations detected' }
  ],

  videoFeatures: [
    { timestamp: '2025-08-28T15:01:30Z', feature: 'Professional posture and eye contact with camera' },
    { timestamp: '2025-08-28T15:02:45Z', feature: 'Eyes briefly looked to the right - checking second monitor' },
    { timestamp: '2025-08-28T15:05:00Z', feature: 'Natural hand gestures while explaining technical concepts' },
    { timestamp: '2025-08-28T15:07:20Z', feature: 'Looking down at desk - drawing diagram on paper' },
    { timestamp: '2025-08-28T15:08:45Z', feature: 'Eyes focused on screen-sharing window - legitimate behavior' },
    { timestamp: '2025-08-28T15:11:15Z', feature: 'Maintained eye contact during authentication discussion' },
    { timestamp: '2025-08-28T15:13:20Z', feature: 'Thinking expression - looking up briefly while processing question' },
    { timestamp: '2025-08-28T15:15:40Z', feature: 'Confident demeanor - steady gaze and clear articulation' },
    { timestamp: '2025-08-28T15:18:10Z', feature: 'Brief distraction - glanced at phone notification' },
    { timestamp: '2025-08-28T15:18:15Z', feature: 'Immediately refocused on interview - good recovery' },
    { timestamp: '2025-08-28T15:21:30Z', feature: 'Engaged listening - nodding at interviewer questions' },
    { timestamp: '2025-08-28T15:22:30Z', feature: 'Professional conclusion - maintained eye contact throughout' }
  ]
};

export const seniorFullstackInterview = {
  interviewDomain: 'senior-fullstack' as const,
  experienceLevel: 'senior' as const,
  transcript: `Interviewer: As a senior fullstack developer, how would you architect a real-time chat application for 100k concurrent users?

Candidate: This is a complex system design problem. I'd approach it with a microservices architecture:

Frontend: React/Vue with WebSocket connections for real-time messaging. I'd implement connection pooling and reconnection logic for reliability.

Backend Services:
- Authentication Service: JWT-based with refresh tokens
- Chat Service: Node.js with Socket.io for WebSocket management
- Message Service: Handles message persistence and delivery
- User Service: Manages user profiles and presence
- Notification Service: Push notifications and email alerts

Database Architecture:
- PostgreSQL for user data and chat metadata
- MongoDB or Cassandra for message storage (optimized for write-heavy loads)
- Redis for caching active user sessions and recent messages

Infrastructure:
- Load balancers with sticky sessions for WebSocket connections
- Message queues (RabbitMQ/Apache Kafka) for reliable message delivery
- CDN for static assets and file sharing
- Auto-scaling groups for handling traffic spikes

For 100k concurrent users, I'd implement horizontal scaling with multiple chat service instances, use Redis clustering for session management, and implement message sharding based on chat room IDs.

Interviewer: How would you ensure the system handles failures gracefully?

Candidate: Resilience is critical at this scale. I'd implement:

Circuit Breaker Pattern: To prevent cascading failures when services are down
Database Replication: Master-slave setup with automatic failover
Message Durability: All messages persisted before acknowledgment
Graceful Degradation: If real-time fails, fall back to polling
Health Checks: All services expose health endpoints for monitoring
Rate Limiting: Per-user and per-IP limits to prevent abuse

For monitoring, I'd use distributed tracing (Jaeger/Zipkin), metrics collection (Prometheus), and real-time alerting. I'd also implement comprehensive logging with correlation IDs across all services.

Interviewer: How do you approach mentoring junior developers on your team?

Candidate: Mentoring is one of my favorite aspects of senior roles. My approach includes:

Technical Growth:
- Code reviews focused on learning, not just catching bugs
- Pairing sessions for complex features
- Sharing architectural decisions and trade-offs
- Encouraging them to research and present new technologies

Process Improvement:
- Teaching debugging techniques and problem-solving approaches
- Showing how to break down complex problems
- Introducing testing best practices and TDD when appropriate
- Sharing knowledge about production systems and monitoring

Career Development:
- Regular one-on-ones to discuss goals and challenges
- Creating opportunities for them to lead small projects
- Encouraging conference attendance and community involvement
- Being available for questions and providing context for business decisions

I believe in giving increasing autonomy while maintaining support, and celebrating their successes to build confidence.

Interviewer: Describe a time when you had to make a difficult technical decision.

Candidate: We had a legacy monolith that was becoming unmaintainable, but the business wanted new features quickly. The team was split between refactoring vs. rebuilding vs. extracting microservices.

I led the technical evaluation:
- Analyzed code complexity and technical debt
- Estimated effort for each approach
- Considered team skills and business timeline
- Evaluated risk factors and rollback strategies

I recommended the strangler fig pattern: gradually extracting services while keeping the monolith running. This allowed us to:
- Deliver new features in modern services
- Reduce risk by incremental migration
- Learn microservice patterns before full commitment
- Maintain system stability during transition

The decision required buy-in from product managers and explaining the long-term benefits despite slower initial progress. Two years later, we'd successfully migrated 70% of functionality with improved reliability and development velocity.

Interviewer: What's your approach to staying current with technology trends?

Candidate: I balance staying current with maintaining deep expertise:

Continuous Learning:
- Follow key thought leaders and engineering blogs
- Participate in architecture discussions on platforms like Software Architecture Monday
- Attend conferences and local meetups when possible
- Maintain side projects to experiment with new technologies

Evaluation Framework:
- I don't adopt every new technology immediately
- Look for proven solutions to real problems we face
- Consider team learning curve and maintenance overhead
- Focus on technologies with strong community support and longevity indicators

Knowledge Sharing:
- Present findings to the team through tech talks
- Write internal documentation about evaluations
- Encourage team members to research and share their findings
- Create proof-of-concepts for promising technologies

I believe in being a "thoughtful early adopter" rather than being on the bleeding edge or completely conservative.`,

  activityLogs: [
    { timestamp: '2025-08-28T16:00:00Z', event: 'Interview started - full screen mode enabled' },
    { timestamp: '2025-08-28T16:01:45Z', event: 'Screen recording initiated by interview platform' },
    { timestamp: '2025-08-28T16:05:30Z', event: 'No tab switching detected - focused behavior' },
    { timestamp: '2025-08-28T16:08:15Z', event: 'Whiteboarding tool opened within interview platform' },
    { timestamp: '2025-08-28T16:12:15Z', event: 'External application attempted to gain focus (Slack notification)' },
    { timestamp: '2025-08-28T16:12:18Z', event: 'User dismissed notification without switching' },
    { timestamp: '2025-08-28T16:18:45Z', event: 'Microphone muted briefly (cough)' },
    { timestamp: '2025-08-28T16:18:50Z', event: 'Microphone unmuted - continued interview' },
    { timestamp: '2025-08-28T16:22:30Z', event: 'Browser refresh detected (possible connectivity issue)' },
    { timestamp: '2025-08-28T16:22:35Z', event: 'Interview session restored successfully' },
    { timestamp: '2025-08-28T16:25:20Z', event: 'Screen sharing initiated for architecture diagram' },
    { timestamp: '2025-08-28T16:28:40Z', event: 'Screen sharing ended' },
    { timestamp: '2025-08-28T16:30:10Z', event: 'No security violations detected throughout session' },
    { timestamp: '2025-08-28T16:35:00Z', event: 'Interview completed - clean session' }
  ]
};

export const interviewScenarios = {
  juniorWebDeveloper: juniorWebDeveloperInterview,
  backendDeveloper: backendDeveloperInterview,
  seniorFullstack: seniorFullstackInterview
};
