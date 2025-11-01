#!/usr/bin/env python
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'komb_backend.settings')
django.setup()

from accounts.models import User

def change_role(email, new_role):
    valid_roles = ['customer', 'vendor', 'delivery', 'admin']
    
    if new_role not in valid_roles:
        print(f"❌ Rôle invalide. Choisissez parmi: {', '.join(valid_roles)}")
        return
    
    try:
        user = User.objects.get(email=email)
        old_role = user.role
        user.role = new_role
        user.save()
        print(f"✅ Rôle de {email} changé de '{old_role}' à '{new_role}'")
        
        dashboard_urls = {
            'vendor': '/vendor/dashboard',
            'delivery': '/delivery/dashboard',
            'admin': '/admin/dashboard',
            'customer': '/'
        }
        
        print(f"🔗 Dashboard accessible à: {dashboard_urls[new_role]}")
    except User.DoesNotExist:
        print(f"❌ Utilisateur {email} non trouvé")

if __name__ == "__main__":
    import sys
    
    if len(sys.argv) != 3:
        print("Usage: python change_user_role.py <email> <role>")
        print("Roles: customer, vendor, delivery, admin")
        print("\nExemple:")
        print("  python change_user_role.py demo@komb.com vendor")
        sys.exit(1)
    
    email = sys.argv[1]
    role = sys.argv[2]
    change_role(email, role)
