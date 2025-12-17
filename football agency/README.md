# Football Agency Sierra Leone Website

## Overview

A fully functional website for Football Agency Sierra Leone with player management, match scheduling, and agency information.

## Features

### Players Page

- **Search Functionality**: Search players by name or position
- **Filter by Position**: Filter players by Forward, Midfielder, Defender, or Goalkeeper
- **Player Profiles**: Click "View Profile" to see detailed player information including:
  - Age and nationality
  - Statistics (matches, goals, assists)
  - Club history with years and appearances
  - Player biography
  - Clean sheets (for goalkeepers)

### Matches Page

- **Upcoming Matches**: View upcoming fixtures with date, time, and stadium information
- **Results**: View past match results with scores
- **Tab Navigation**: Switch between "Upcoming" and "Results" tabs

### About Us Page

- **Agency Information**: Vision, mission, and history
- **Achievements**: Display of key achievements and statistics
- **Team Members**: Information about key staff members and their roles
- **Headquarters Details**: Complete agency contact information

### Contact Page

- **Location Information**: Address and contact details
- **Social Media Links**: Functional links to WhatsApp, Facebook, Instagram, and Twitter
- **Contact Map**: Visual representation of agency location

### General Features

- **Responsive Design**: Fully mobile-friendly interface
- **Navigation**: Easy navigation across all pages
- **Modern UI**: Clean, professional design with smooth animations
- **Footer**: Present on all pages

## Technical Features

### JavaScript

- Dynamic player filtering and search
- Interactive player profile modals
- Match tab switching
- Data-driven content from `js/data.js`

### CSS

- Mobile responsive design (supports screens from 480px to 1920px+)
- CSS Grid for layouts
- Smooth transitions and animations
- Professional color scheme with blue primary color

### Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## File Structure

```
football agency/
├── css/
│   └── style.css              # All styling and responsive design
├── html/
│   ├── home.html             # Home page
│   ├── players.html          # Players page with search and filters
│   ├── matches.html          # Matches page with fixtures and results
│   ├── about.html            # About Us page with agency details
│   └── contact.html          # Contact page with social media links
├── images/                   # Images folder with all image assets
├── js/
│   ├── data.js              # Player and match data
│   └── main.js              # Main JavaScript functionality
├── server.py                # Python web server
└── run_server.bat           # Batch file to run server on Windows
```

## How to Run

### Method 1: Using the Batch File (Windows)

1. Extract the zip file
2. Double-click `run_server.bat`
3. Your browser will automatically open to `http://localhost:8000`

### Method 2: Using Command Line

1. Open PowerShell or Command Prompt
2. Navigate to the project folder
3. Run: `python server.py`
4. Open your browser and go to `http://localhost:8000`

### Method 3: Manual

1. Extract the zip file
2. Open any HTML file in the `html` folder directly in your browser
3. Note: CSS may not load properly due to CORS restrictions - use Method 1 or 2 for best results

## Player Data

### Current Players

1. **Mohamed Kamara** - Midfielder (Age 22)

   - Club History: East End Lions, Bo Rangers
   - Stats: 22 Matches, 8 Goals, 10 Assists

2. **Emmanuel Brandon** - Forward (Age 20)

   - Club History: Kallon FC, East End Lions
   - Stats: 20 Matches, 15 Goals, 5 Assists

3. **Abdul Kamara** - Defender (Age 24)

   - Club History: Ports Authority, Bo Rangers
   - Stats: 15 Matches, 1 Goal, 0 Assists

4. **John Turay** - Goalkeeper (Age 26)
   - Club History: Wusum FC, Kallon FC
   - Stats: 22 Matches, 8 Clean Sheets

## Match Data

### Teams

- Kallon FC
- East End Lions
- Wusum FC
- Ports Authority
- Luawa FC
- Bo Rangers
- Eagles
- Bai Bureh Warriors

### Current Fixtures and Results

See the Matches page for upcoming fixtures and past results.

## Agency Contact Information

- **Address**: 42 Siaka Stevens Street, Freetown, Sierra Leone
- **Phone**: +232 30 230 347
- **Email**: info@footballagencysl.com
- **Founded**: 2015
- **Certification**: ISO 9001 Certified Agency

## Social Media

- WhatsApp: https://wa.me/23230230347
- Facebook: https://www.facebook.com/footballagencysl
- Instagram: https://www.instagram.com/footballagencysl
- Twitter: https://www.twitter.com/footballagencysl

## Key Features Explained

### Player Search

- Type a player's name in the search box to find them
- Results update in real-time as you type

### Player Filtering

- Click the "Position ▼" dropdown to filter by position
- Combine with search for more specific results

### Player Profiles

- Click "View Profile" on any player card
- View detailed statistics and club history
- Modal popup with complete player information

### Match Navigation

- Click "Upcoming" to view future matches
- Click "Results" to view past match results
- Matches display team logos, scores (for results), and dates

## Customization

### Adding Players

Edit `js/data.js` and add new player objects to the `playersData` array:

```javascript
{
    id: 5,
    name: "Player Name",
    position: "Position",
    age: 25,
    nationality: "Sierra Leone",
    image: "../images/image.jpeg",
    stats: { matches: 10, goals: 5, assists: 2 },
    clubHistory: [
        { club: "Club Name", years: "2020-2023", appearances: 45 }
    ],
    bio: "Player biography..."
}
```

### Adding Matches

Edit `js/data.js` and add new match objects to `matchesData.upcoming` or `matchesData.results`:

```javascript
{
    id: 5,
    homeTeam: "Team 1",
    awayTeam: "Team 2",
    homeImage: "../images/team1.jpeg",
    awayImage: "../images/team2.jpeg",
    date: "Dec 30, 2025",
    time: "15:00 GMT",
    stadium: "Stadium Name",
    competition: "League Match"
}
```

## Browser Console

If you encounter any issues, check the browser console (F12) for error messages.

## Performance

- All images should be optimized (compressed) for better loading
- The website works offline once cached by the browser
- Typical load time: <2 seconds on modern connections

## Security Notes

- All external links (social media) open in new tabs
- No user data is collected or stored
- Contact information is displayed for manual outreach

## Support

For issues or feature requests, contact the agency at info@footballagencysl.com

---

**Football Agency Sierra Leone**  
Developing Sierra Leone's Best Talent
