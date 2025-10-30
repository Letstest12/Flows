<user_request>Create a Link in Bio web application where users can create a personal profile page and add multiple external links (e.g., social media, websites, etc.) that can be shared via a single bio link.

⚙️ Tech Stack

Frontend: React.js (with TailwindCSS for styling and responsive UI)

Backend: Nest.js (REST API with authentication and CRUD endpoints)

Database: SQL (e.g., PostgreSQL or MySQL)

User Dashboard
Add, edit, delete links (title + URL + icon)

Reorder links via drag-and-drop

Live preview of the profile page

Analytics: track total clicks per link

Public Profile Page
Accessible via a unique username slug (e.g., yourdomain.com/username)

Display profile picture, name, bio, and custom theme

Responsive mobile-friendly design

Customization
Users can select from pre-built themes ( add more than 20 themes) 

Option to upload profile image and background image

Admin Panel (Optional)
Manage users

View overall usage stats

🧱 Backend Requirements (Nest.js)

REST API for user management and link CRUD

Database schema:

Links: id, user_id, title, url, order_index, click_count, created_at, updated_at

Endpoint to track and increment link clicks

🎨 Frontend (React.js)

Dashboard with CRUD operations via API integration

Profile page component for public view

Realtime preview as user edits

Responsive design with TailwindCSS

Use React Router for routing (Dashboard, Profile, etc.)

📊 Database (SQL)

Use a relational database (SQL)

Proper foreign keys and indexing for performance

🚀 Extra Enhancements

Analytics dashboard for users

QR code generator for bio link

Custom domain mapping for premium users

Dark/light theme toggle

✅ Deliverables

Functional front-end (React.js)

Working back-end API (Nest.js)

Connected SQL database

Public profile pages accessible by username

dont write any authentication page like login or sign ups</user_request>

<todo_list>
1. Create dashboard page at `/dashboard` with drag-and-drop link management (add/edit/delete links with title, URL, icon), live preview panel, profile customization (name, bio, profile image, background image), and 20+ theme selector with real-time preview
2. Build public profile page at `/[username]` route that displays user's profile picture, name, bio, themed background, and clickable links with analytics tracking integration
3. Implement mock backend API routes in Next.js API directory for user profile CRUD, links CRUD with order_index, click tracking endpoint, and analytics data retrieval
4. Add analytics dashboard tab showing link click statistics with charts and QR code generator for bio link sharing
5. Create admin panel at `/admin` for user management and overall usage statistics, and update homepage with Link in Bio landing page showcasing features
</todo_list>