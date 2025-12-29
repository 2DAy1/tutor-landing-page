# Quick Start Guide - Run Locally

## Step 1: Create Virtual Environment

```bash
# Windows PowerShell
python -m venv venv
venv\Scripts\activate

# Windows CMD
python -m venv venv
venv\Scripts\activate.bat

# Linux/Mac
python -m venv venv
source venv/bin/activate
```

## Step 2: Install Dependencies

```bash
pip install -r requirements.txt
```

## Step 3: Create Environment File

Create a `.env` file in the project root with:

```env
SECRET_KEY=django-insecure-dev-key-change-in-production
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
TELEGRAM_BOT_TOKEN=your-bot-token-here
TELEGRAM_ADMIN_CHAT_ID=your-chat-id-here
```

**Note:** For local testing, you can leave Telegram settings empty - the app will work but notifications won't be sent.

## Step 4: Run Migrations

```bash
python manage.py migrate
```

## Step 5: Create Initial Courses

```bash
python manage.py create_courses
```

## Step 6: Compile Translations (Optional but Recommended)

```bash
python manage.py compilemessages
```

## Step 7: Create Superuser (Optional - for Admin Access)

```bash
python manage.py createsuperuser
```

Follow the prompts to create an admin user.

## Step 8: Run Development Server

```bash
python manage.py runserver
```

## Step 9: Access the Application

- **Main Page**: http://localhost:8000/
- **Admin Panel**: http://localhost:8000/admin/
- **English Version**: http://localhost:8000/en/

## Troubleshooting

### Issue: "No module named 'django'"
**Solution**: Make sure virtual environment is activated and dependencies are installed.

### Issue: "ModuleNotFoundError: No module named 'dotenv'"
**Solution**: Run `pip install python-dotenv` or reinstall requirements.

### Issue: Database errors
**Solution**: Make sure you ran `python manage.py migrate`

### Issue: No courses showing
**Solution**: Run `python manage.py create_courses`

### Issue: Translations not working
**Solution**: Run `python manage.py compilemessages`

## Testing

Run the test suite:

```bash
python manage.py test
```

## What You'll See

1. **Home Page** (`/`): Course selection page with Programming and Mathematics options
2. **Registration Form** (`/register/` or `/register/programming/`): Full registration form
3. **Thank You Page** (`/thank-you/`): Confirmation after successful registration
4. **Admin Panel** (`/admin/`): Django admin for managing courses and registrations

## Next Steps

- Configure Telegram bot (optional) for admin notifications
- Customize templates in `templates/registration/`
- Add more courses via admin panel
- Review registrations in admin panel


