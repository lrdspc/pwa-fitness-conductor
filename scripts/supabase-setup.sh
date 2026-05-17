#!/bin/bash
# Supabase Setup Script for PWA Fitness Conductor

echo "🔧 Configuring Supabase for PWA Fitness Conductor..."

# Project reference
PROJECT_REF="pgrdfrsjjszadjtshdui"

# Set environment variables
echo "📝 Setting environment variables..."
supabase secrets set NEXT_PUBLIC_SITE_URL="https://pwa-fitness-conductor.vercel.app"

echo ""
echo "✅ Setup complete!"
echo ""
echo "⚠️  Manual configuration required in Supabase Dashboard:"
echo ""
echo "1. Go to: https://supabase.com/dashboard/project/$PROJECT_REF/auth/providers"
echo "2. Click on 'Email' provider"
echo "3. Configure:"
echo "   - Site URL: https://pwa-fitness-conductor.vercel.app"
echo "   - Redirect URLs: https://pwa-fitness-conductor.vercel.app/auth/callback"
echo ""
echo "4. Go to: https://supabase.com/dashboard/project/$PROJECT_REF/auth/url-configuration"
echo "5. Set:"
echo "   - Site URL: https://pwa-fitness-conductor.vercel.app"
echo "   - Redirect URLs:"
echo "     - https://pwa-fitness-conductor.vercel.app/auth/callback"
echo "     - http://localhost:3000/auth/callback"
echo ""
echo "6. (Optional) Customize email templates:"
echo "   - Go to: Authentication > Providers > Email > Templates"
echo "   - Edit the Invite template for a custom design"
echo ""
echo "📚 See: conductor/email-setup.md for detailed instructions"