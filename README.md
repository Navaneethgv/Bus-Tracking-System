# Gov Bus Tracking Project

## Overview
The Gov Bus Tracking project is a full-stack application designed to provide real-time tracking of buses. It consists of a backend built with Java and Spring Boot, and a frontend developed using React. The application allows users to view bus locations, routes, and seat availability.

## Project Structure
The project is organized into two main directories: `backend` and `frontend`.

### Backend
The backend is implemented using Java and Spring Boot. It includes the following components:

- **BusTrackingApplication.java**: The main entry point of the Spring Boot application.
- **Controllers**:
  - **BusController.java**: Handles HTTP requests related to bus operations (CRUD).
  - **BusWebSocketController.java**: Manages WebSocket connections for real-time updates.
- **Models**:
  - **BusLocation.java**: Represents the location of a bus.
  - **BusRoute.java**: Represents a bus route.
  - **RouteStop.java**: Represents a stop on a bus route.
- **Configuration**:
  - **WebSocketConfig.java**: Configures WebSocket settings.
- **Services**:
  - **BusService.java**: Contains business logic for bus operations.
- **pom.xml**: Maven configuration file for project dependencies and build settings.

### Frontend
The frontend is developed using React and includes the following components:

- **Components**:
  - **BusMap.jsx**: Displays a map showing real-time bus locations.
  - **BusList.jsx**: Displays a list of buses and their statuses.
  - **RouteDetails.jsx**: Shows detailed information about a selected bus route.
  - **SeatAvailability.jsx**: Displays seat availability on a bus.
- **App.js**: Main application component that sets up routing and layout.
- **index.js**: Entry point of the React application.
- **package.json**: npm configuration file for dependencies and scripts.

## Getting Started
To run the application, follow these steps:

### Backend
1. Navigate to the `backend` directory.
2. Build the project using Maven:
   ```
   mvn clean install
   ```
3. Run the application:
   ```
   mvn spring-boot:run
   ```

### Frontend
1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```
   npm install
   ```
3. Start the React application:
   ```
   npm start
   ```

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License
This project is licensed under the MIT License.