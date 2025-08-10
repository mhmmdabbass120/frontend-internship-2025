import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const WeatherDashboard = () => {
  const [weatherData, setWeatherData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchCity, setSearchCity] = useState('');
  const [currentLocation, setCurrentLocation] = useState(null);

  // Default cities to display
  const defaultCities = ['New York', 'London', 'Tokyo', 'Paris', 'Sydney'];
  
  // RapidAPI configuration
  const RAPIDAPI_KEY = '10b75fb9f6mshf347a303be3d6bfp13ab14jsn3f61fc0fbfe1';
  const RAPIDAPI_HOST = 'open-weather13.p.rapidapi.com';

  useEffect(() => {
    // Load default cities and current location on mount
    loadDefaultCities();
    getCurrentLocation();
  }, []);

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          fetchWeatherByCoords(latitude, longitude);
        },
        (error) => {
          console.log('Location access denied:', error);
        }
      );
    }
  };

  const fetchWeatherByCoords = async (lat, lon) => {
    try {
      const options = {
        method: 'GET',
        url: 'https://open-weather13.p.rapidapi.com/latlon',
        params: {
          latitude: lat.toString(),
          longitude: lon.toString(),
          lang: 'EN'
        },
        headers: {
          'x-rapidapi-key': RAPIDAPI_KEY,
          'x-rapidapi-host': RAPIDAPI_HOST
        }
      };

      const response = await axios.request(options);
      setCurrentLocation(response.data);
    } catch (error) {
      console.error('Error fetching current location weather:', error);
    }
  };

  const loadDefaultCities = async () => {
    setLoading(true);
    const cityPromises = defaultCities.map(city => fetchWeatherData(city));
    try {
      const results = await Promise.all(cityPromises);
      setWeatherData(results.filter(result => result !== null));
    } catch (error) {
      console.error('Error loading default cities:', error);
    }
    setLoading(false);
  };

  const fetchWeatherData = async (cityName) => {
    try {
      // Current weather using city name
      const currentOptions = {
        method: 'GET',
        url: 'https://open-weather13.p.rapidapi.com/city',
        params: {
          city: cityName.trim(),
          lang: 'EN'
        },
        headers: {
          'x-rapidapi-key': RAPIDAPI_KEY,
          'x-rapidapi-host': RAPIDAPI_HOST
        }
      };

      const currentResponse = await axios.request(currentOptions);
      const currentData = currentResponse.data;
      
      if (!currentData || !currentData.main || !currentData.name) {
        console.log('Invalid weather data received for:', cityName);
        return null;
      }

      // Get coordinates for forecast
      const lat = currentData.coord.lat;
      const lon = currentData.coord.lon;

      // 5-day forecast
      const forecastOptions = {
        method: 'GET',
        url: 'https://open-weather13.p.rapidapi.com/fivedaysforcast',
        params: {
          latitude: lat.toString(),
          longitude: lon.toString(),
          lang: 'EN'
        },
        headers: {
          'x-rapidapi-key': RAPIDAPI_KEY,
          'x-rapidapi-host': RAPIDAPI_HOST
        }
      };

      const forecastResponse = await axios.request(forecastOptions);
      const forecastData = forecastResponse.data;
      
      // Process forecast data to get daily forecasts
      const dailyForecasts = processForecastData(forecastData.list || []);
      
      return {
        id: currentData.id || Date.now(),
        name: currentData.name,
        country: currentData.sys?.country || '',
        current: {
          temp: Math.round(currentData.main.temp),
          description: currentData.weather[0].description,
          icon: currentData.weather[0].icon,
          humidity: currentData.main.humidity,
          windSpeed: currentData.wind?.speed || 0,
          feelsLike: Math.round(currentData.main.feels_like)
        },
        forecast: dailyForecasts.slice(0, 5) // 5-day forecast
      };
    } catch (error) {
      console.error(`Error fetching weather for ${cityName}:`, error);
      return null;
    }
  };



  const processForecastData = (forecastList) => {
    if (!forecastList || forecastList.length === 0) return [];
    
    const today = new Date();
    const daily = {};
    
    forecastList.forEach(item => {
      const forecastDate = new Date(item.dt * 1000);
      const dateKey = forecastDate.toDateString();
      
      // Skip today's data, only get future days
      if (forecastDate.getDate() > today.getDate() || forecastDate.getMonth() > today.getMonth()) {
        if (!daily[dateKey]) {
          daily[dateKey] = {
            date: dateKey,
            temp: Math.round(item.main.temp),
            description: item.weather[0].description,
            icon: item.weather[0].icon,
            dateObj: forecastDate
          };
        }
      }
    });
    
    // Sort by date and return only next 5 days
    return Object.values(daily)
      .sort((a, b) => a.dateObj - b.dateObj)
      .slice(0, 5);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchCity.trim()) return;
    
    setLoading(true);
    const newWeatherData = await fetchWeatherData(searchCity.trim());
    
    if (newWeatherData) {
      setWeatherData(prev => {
        const filtered = prev.filter(item => item.id !== newWeatherData.id);
        return [newWeatherData, ...filtered];
      });
      setSearchCity('');
    } else {
      alert('City not found. Please check the spelling and try again.');
    }
    setLoading(false);
  };

  const handleMyLocation = () => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          fetchWeatherByCoords(latitude, longitude);
          setLoading(false);
        },
        (error) => {
          setLoading(false);
          alert('Unable to access your location. Please enable location services and try again.');
          console.log('Location access denied:', error);
        }
      );
    } else {
      alert('Geolocation is not supported by this browser.');
    }
  };

  const getWeatherIcon = (iconCode) => {
    // Weather icon mapping for common conditions
    const iconMap = {
      '01d': '☀️', '01n': '🌙', // clear sky
      '02d': '⛅', '02n': '☁️', // few clouds
      '03d': '☁️', '03n': '☁️', // scattered clouds
      '04d': '☁️', '04n': '☁️', // broken clouds
      '09d': '🌧️', '09n': '🌧️', // shower rain
      '10d': '🌦️', '10n': '🌧️', // rain
      '11d': '⛈️', '11n': '⛈️', // thunderstorm
      '13d': '❄️', '13n': '❄️', // snow
      '50d': '🌫️', '50n': '🌫️', // mist
    };
    
    return iconMap[iconCode] || '🌤️';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-between items-center mb-4">
            <Link
              to="/"
              className="px-4 py-2 bg-gradient-to-r from-gray-500 to-gray-600 text-white rounded-lg hover:from-gray-600 hover:to-gray-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center gap-2"
            >
              ← Back to Projects
            </Link>
            <div></div> {/* Spacer for center alignment */}
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-sky-600 to-blue-600 bg-clip-text text-transparent mb-2">
            🌤️ Weather Dashboard
          </h1>
          <p className="text-gray-600">Real-time weather data and forecasts for cities worldwide</p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <form onSubmit={handleSearch} className="flex gap-2 mb-4">
            <input
              type="text"
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              placeholder="Search for a city..."
              className="flex-1 px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/80 backdrop-blur-sm"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50"
            >
              🔍
            </button>
          </form>
          
          {/* My Location Button */}
          <div className="text-center">
            <button
              onClick={handleMyLocation}
              disabled={loading}
              className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 flex items-center gap-2 mx-auto"
            >
              📍 Use My Location
            </button>
          </div>
        </div>

        {/* Current Location Weather */}
        {currentLocation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
              📍 Your Current Location
            </h2>
            <div className="bg-gradient-to-r from-green-400 to-blue-500 rounded-xl p-6 text-white shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold">{currentLocation.name}</h3>
                  <p className="text-lg">{Math.round(currentLocation.main.temp)}°C</p>
                  <p className="capitalize">{currentLocation.weather[0].description}</p>
                </div>
                <div className="text-4xl">
                  {getWeatherIcon(currentLocation.weather[0].icon)}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <p className="mt-2 text-gray-600">Loading weather data...</p>
          </div>
        )}

        {/* Weather Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {weatherData.map((city) => (
            <div key={city.id} className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-white/50">
              {/* City Header */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{city.name}</h3>
                  <p className="text-gray-500">{city.country}</p>
                </div>
                <div className="text-3xl">
                  {getWeatherIcon(city.current.icon)}
                </div>
              </div>

              {/* Current Weather */}
              <div className="mb-6">
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {city.current.temp}°C
                </div>
                <p className="text-gray-600 capitalize mb-2">{city.current.description}</p>
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-500">
                  <div>💧 Humidity: {city.current.humidity}%</div>
                  <div>💨 Wind: {city.current.windSpeed} m/s</div>
                  <div className="col-span-2">🌡️ Feels like: {city.current.feelsLike}°C</div>
                </div>
              </div>

              {/* 3-Day Forecast */}
              <div>
                <h4 className="font-semibold text-gray-800 mb-3">3-Day Forecast</h4>
                <div className="space-y-2">
                  {city.forecast.map((day, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">
                        {index === 0 ? 'Today' : new Date(day.date).toLocaleDateString('en', { weekday: 'short' })}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-lg">
                          {getWeatherIcon(day.icon)}
                        </span>
                        <span className="font-medium">{day.temp}°C</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* API Notice */}
        <div className="mt-8 p-4 bg-green-100 border border-green-300 rounded-lg">
          <p className="text-green-800 text-center">
            <strong>✅ Live Weather Data:</strong> Connected to RapidAPI Weather Service - Showing real-time weather information!
          </p>
        </div>
      </div>
    </div>
  );
};

export default WeatherDashboard;
