# Trackbox

Trackbox is a web tracking platform similar to Google Analytics Light. It is designed to provide user behavior analytics on websites, allowing users to track visits, page transitions, traffic sources, session durations, and other actions such as clicks and scrolls.

## Project Goals

The goal of the Trackbox project is to develop a professional full-stack production/SaaS-level application with a scalable, event-driven architecture.

## Features

- **User Registration and Authentication**: Supports JWT and OAuth for secure user authentication.
- **Site Management**: Users can add and manage their websites.
- **Custom Tracking Script**: Generates a lightweight, framework-free `track.js` script for embedding on user sites.
- **Data Collection**: Collects user actions such as page views, scrolls, clicks, referrer, user-agent, and geo-IP.
- **Analytics Dashboard**: Provides charts and filtering options by date and site.
- **Live Monitoring**: Supports live monitoring through WebSocket or polling.
- **API Access**: Provides API access for exporting metrics.
- **Admin Panel**: Allows viewing all sites and users, error logs, and event tracking.

## Architecture

- **Frontend**: Built with Next.js, React, and TailwindCSS.
- **Backend**: Developed using NestJS, Prisma ORM, and PostgreSQL.
- **Messaging**: Utilizes RabbitMQ for event-driven processing.
- **Security**: Implements JWT tokens, rate limiting, CORS, and input validation.

## Getting Started

### Prerequisites

- Node.js 18+
- Docker and Docker Compose

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/trackbox.git
   cd trackbox
   ```

2. Set up environment variables:
   - Create a `.env` file in the `trackbox-backend` directory with the following variables:
     ```
     DATABASE_URL=postgresql://myuser:mypassword@localhost:5432/trackbox_db
     JWT_SECRET=your_secure_jwt_secret
     GOOGLE_CLIENT_ID=your_google_client_id
     GOOGLE_CLIENT_SECRET=your_google_client_secret
     ```

3. Start the application using Docker Compose:
   ```bash
   docker-compose up --build
   ```

4. Access the application:
   - Frontend: [http://localhost:3001](http://localhost:3001)
   - Backend: [http://localhost:3000](http://localhost:3000)

## Contributing

Contributions are welcome! Please fork the repository and submit a pull request for any improvements.

## License

This project is licensed under the MIT License.

## Contact

For any questions or feedback, please contact [your email].# trackbox
# trackbox
