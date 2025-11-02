# 🌤️ Weather App

A beautiful, modern weather application built with React and Vite that provides real-time weather information for any city in the world.

##  Features

- **Real-time Weather Data**: Get current weather conditions for any city
- **Beautiful UI**: Modern, responsive design with smooth animations
- **Detailed Information**: Temperature, humidity, wind speed, pressure, visibility, and more
- **Weather Icons**: Visual weather representation with emoji icons
- **Sunrise/Sunset Times**: Daily sun information
- **Error Handling**: User-friendly error messages
- **Loading States**: Smooth loading indicators
- **Mobile Responsive**: Works perfectly on all devices

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd weather-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up API Key**
   
   You need to get a free API key from [OpenWeatherMap](https://openweathermap.org/api):
   
   1. Go to [OpenWeatherMap](https://openweathermap.org/api)
   2. Sign up for a free account
   3. Get your API key from your account dashboard
   4. Create a `.env` file in the root directory with:
      ```
      VITE_WEATHER_API_KEY=your_actual_api_key_here
      ```
   
   **Important**: Replace `your_actual_api_key_here` with your real API key from OpenWeatherMap.

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to `http://localhost:5173` to see the app in action!

##  Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

##  How to Use

1. Enter a city name in the search box
2. Click "Search" or press Enter
3. View detailed weather information including:
   - Current temperature and "feels like" temperature
   - Weather description with icon
   - Wind speed
   - Humidity percentage
   - Atmospheric pressure
   - Visibility
   - Sunrise and sunset times

##  Technologies Used

- **React 19** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Axios** - HTTP client for API calls
- **CSS3** - Modern styling with animations
- **OpenWeatherMap API** - Weather data provider

##  API Configuration

The app uses the OpenWeatherMap API to fetch weather data. The API key is stored in the environment variable `VITE_WEATHER_API_KEY`.

**API Endpoint**: `https://api.openweathermap.org/data/2.5/weather`

**Parameters**:
- `q`: City name
- `appid`: Your API key
- `units`: metric (for Celsius)

##  Troubleshooting

### "API key not configured" error
- Make sure you've created a `.env` file in the root directory
- Ensure the API key is correctly formatted: `VITE_WEATHER_API_KEY=your_key_here`
- Restart the development server after adding the `.env` file

### "City not found" error
- Check the spelling of the city name
- Try using the city's English name
- Some cities might need country codes (e.g., "London, UK")

### App not loading
- Make sure all dependencies are installed: `npm install`
- Check that the development server is running: `npm run dev`
- Verify the port 5173 is not being used by another application

##  License

This project is open source and available under the [MIT License](LICENSE).

##  Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

##  Support

If you encounter any issues or have questions, please open an issue on the repository.
