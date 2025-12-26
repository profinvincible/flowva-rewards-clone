# Flowva Rewards Clone - Full-Stack Application

A modern, full-stack rewards management system built with React and Supabase. This application allows users to browse and redeem rewards using a points-based system.

## 🚀 Live Demo

[View Live Application](#) *(Add your Vercel URL here after deployment)*

## 📸 Screenshots

![Rewards Page](./screenshots/rewards-page.png)

## ✨ Features

- **Dynamic Rewards Display**: Browse all available rewards in a beautiful card-based layout
- **Real-time Data**: Rewards are fetched from Supabase database in real-time
- **Responsive Design**: Fully responsive UI that works on desktop, tablet, and mobile
- **Beautiful UI**: Modern purple gradient design with smooth animations
- **Points System**: Each reward displays required points for redemption
- **Categories**: Rewards can be organized by categories (Entertainment, Food & Beverage, etc.)
- **Loading States**: Elegant loading indicators while data is being fetched
- **Error Handling**: User-friendly error messages if something goes wrong

## 🛠️ Tech Stack

### Frontend
- **React** - JavaScript library for building user interfaces
- **Tailwind CSS 3.4.17** - Utility-first CSS framework for styling
- **React Hooks** - useState, useEffect for state management

### Backend
- **Supabase** - Backend-as-a-Service (PostgreSQL database)
- **Supabase Auth** - Authentication system (ready for future implementation)
- **Row Level Security (RLS)** - Database security policies

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **Supabase account** (free tier available at [supabase.com](https://supabase.com))

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/flowva-rewards-clone.git
cd flowva-rewards-clone
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Once your project is ready, go to **Settings** → **API**
3. Copy your:
   - **Project URL**
   - **anon/public API key** (the long key starting with `eyJ...`)

### 4. Configure Supabase Client

Open `src/supabaseClient.js` and update with your credentials:
```javascript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'YOUR_SUPABASE_PROJECT_URL'
const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

### 5. Create Database Table

Go to your Supabase project → **SQL Editor** and run this SQL:
```sql
-- Create rewards table
CREATE TABLE rewards (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name TEXT NOT NULL,
  description TEXT,
  points_required INT8 NOT NULL DEFAULT 0,
  image_url TEXT,
  category TEXT,
  is_available BOOL DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE rewards ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public read access
CREATE POLICY "Enable read access for all users" 
ON rewards FOR SELECT 
USING (true);
```

### 6. Add Sample Data (Optional)
```sql
INSERT INTO rewards (name, description, points_required, category) VALUES
('Amazon Gift Card - $10', 'Redeem 100 points for a $10 Amazon gift card delivered to your email', 100, 'Shopping'),
('Starbucks Coffee Voucher', 'Enjoy a free coffee at any Starbucks location', 50, 'Food & Beverage'),
('Netflix Premium - 1 Month', 'Enjoy one month of Netflix Premium subscription', 250, 'Entertainment');
```

### 7. Run the Application
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure
```
flowva-rewards-clone/
├── public/
│   └── index.html
├── src/
│   ├── App.js                 # Main app component
│   ├── RewardsPage.js         # Rewards page component
│   ├── supabaseClient.js      # Supabase configuration
│   ├── index.css              # Tailwind CSS imports
│   └── index.js               # App entry point
├── tailwind.config.js         # Tailwind configuration
├── package.json               # Dependencies
└── README.md                  # This file
```

## 🗄️ Database Schema

### Rewards Table

| Column | Type | Description |
|--------|------|-------------|
| id | BIGINT | Primary key (auto-generated) |
| name | TEXT | Reward name (required) |
| description | TEXT | Reward description |
| points_required | INT8 | Points needed to redeem (required) |
| image_url | TEXT | URL to reward image (optional) |
| category | TEXT | Reward category (optional) |
| is_available | BOOL | Availability status (default: true) |
| created_at | TIMESTAMPTZ | Creation timestamp |

## 🎨 Customization

### Changing Colors

Edit `src/RewardsPage.js` to modify the gradient colors:
```javascript
// Current gradient: purple to pink
className="bg-gradient-to-br from-purple-600 to-pink-500"

// Change to blue gradient
className="bg-gradient-to-br from-blue-600 to-cyan-500"
```

### Adding More Rewards

Simply add data to your Supabase `rewards` table, and the cards will automatically appear!

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect it's a React app
6. Click "Deploy"

**Important**: Your Supabase credentials are already in the code, so no environment variables needed for this demo. For production, use environment variables!

### Deploy to Netlify

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Select your repository
5. Build command: `npm run build`
6. Publish directory: `build`
7. Click "Deploy"

## 🔐 Security Notes

⚠️ **For Production Use:**

1. **Never commit API keys**: Use environment variables
```javascript
   const supabaseUrl = process.env.REACT_APP_SUPABASE_URL
   const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY
```

2. **Implement Authentication**: Add user login to protect sensitive operations

3. **Row Level Security**: Ensure RLS policies are properly configured

## 🐛 Troubleshooting

### "Invalid API key" error
- Check that you're using the **anon/public key** (not the publishable key)
- Go to Supabase → Settings → API → Legacy anon key

### "Column does not exist" error
- Verify all columns were created in the database
- Run the SQL commands from step 5 again

### Cards not showing
- Check browser console for errors
- Verify Supabase RLS policy is set to allow public read
- Ensure you have data in the `rewards` table

## 📝 Future Enhancements

- [ ] User authentication (signup/login)
- [ ] User points balance tracking
- [ ] Actual reward redemption functionality
- [ ] Admin dashboard to manage rewards
- [ ] Search and filter rewards
- [ ] Reward categories filter
- [ ] Transaction history
- [ ] Email notifications on redemption
- [ ] Image upload for rewards

## 👨‍💻 Author

**Ijeoma**
- GitHub: [@your-username](#)
- Email: your.email@example.com

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built as a technical assessment for Flowva
- Design inspired by [flowvahub.com](https://flowvahub.com)
- Icons: Emoji gift icons
- Framework: Create React App
- Backend: Supabase

---

**Made with ❤️ and React**