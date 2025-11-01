from django.core.management.base import BaseCommand
from catalog.models import Category, Seller, Product
from accounts.models import User, Address, PaymentMethod


class Command(BaseCommand):
    help = 'Seed database with KOM-B e-commerce data'

    def handle(self, *args, **options):
        self.stdout.write('🌱 Seeding database...')

        cat1, _ = Category.objects.get_or_create(slug='fruits-legumes', defaults={'name': 'Fruits & Légumes', 'description': 'Produits frais de nos plantations', 'image': '🥬'})
        cat2, _ = Category.objects.get_or_create(slug='viandes-poissons', defaults={'name': 'Viandes & Poissons', 'description': 'Qualité supérieure', 'image': '🐟'})
        cat3, _ = Category.objects.get_or_create(slug='produits-laitiers', defaults={'name': 'Produits Laitiers', 'description': 'Fromages et dérivés', 'image': '🥛'})
        cat4, _ = Category.objects.get_or_create(slug='epicerie', defaults={'name': 'Épicerie', 'description': 'Produits secs et conserves', 'image': '🛒'})
        self.stdout.write(self.style.SUCCESS('✅ Categories created'))

        seller, _ = Seller.objects.get_or_create(
            name='La Ferme Du Soleil Levant',
            defaults={
                'logo': 'https://via.placeholder.com/150',
                'rating': 4.8,
                'total_sales': 15420,
                'verified': True
            }
        )
        self.stdout.write(self.style.SUCCESS('✅ Seller created'))

        products_data = [
            {'name': 'Tomates Bio', 'slug': 'tomates-bio', 'description': 'Tomates fraîches de nos fermes biologiques', 'price': 2500, 'compare_price': 3000, 'stock': 150, 'sku': 'KMB-TOM-001', 'images': [{'id': '1', 'url': '/products/tomate.jpg', 'alt': 'Tomates Bio', 'is_primary': True}], 'category': cat1, 'rating': 4.5, 'review_count': 45, 'specifications': {'Origine': 'Locale', 'Type': 'Bio', 'Poids': '1 kg'}},
            {'name': 'Avocats Premium', 'slug': 'avocats-premium', 'description': 'Avocats mûrs à point, riches en nutriments', 'price': 3500, 'stock': 80, 'sku': 'KMB-AVO-001', 'images': [{'id': '2', 'url': '/products/avocat.jpg', 'alt': 'Avocats', 'is_primary': True}], 'category': cat1, 'rating': 4.8, 'review_count': 67},
            {'name': 'Carottes Fraîches', 'slug': 'carottes-fraiches', 'description': 'Carottes croquantes et sucrées, cultivées sans pesticides', 'price': 1500, 'stock': 200, 'sku': 'KMB-CAR-001', 'images': [{'id': '3', 'url': '/products/carotte.jpg', 'alt': 'Carottes', 'is_primary': True}], 'category': cat1, 'rating': 4.3, 'review_count': 28},
            {'name': 'Mangues Juteuses', 'slug': 'mangues-juteuses', 'description': 'Mangues sucrées et parfumées, importées directement des vergers', 'price': 4000, 'compare_price': 4500, 'stock': 60, 'sku': 'KMB-MAN-001', 'images': [{'id': '4', 'url': '/products/mangue.jpg', 'alt': 'Mangues', 'is_primary': True}], 'category': cat1, 'rating': 4.9, 'review_count': 89},
            {'name': 'Poulet Fermier', 'slug': 'poulet-fermier', 'description': 'Poulet élevé en plein air, alimentation naturelle', 'price': 12000, 'stock': 35, 'sku': 'KMB-POU-001', 'images': [{'id': '5', 'url': '/products/poulet.jpg', 'alt': 'Poulet Fermier', 'is_primary': True}], 'category': cat2, 'rating': 4.7, 'review_count': 52, 'specifications': {'Élevage': 'Plein air', 'Poids': '1.5 kg', 'Origine': 'Locale'}},
            {'name': 'Poisson Tilapia Frais', 'slug': 'tilapia-frais', 'description': 'Tilapia fraîchement pêché, riche en protéines', 'price': 8000, 'stock': 25, 'sku': 'KMB-TIL-001', 'images': [{'id': '6', 'url': '/products/tilapia.jpg', 'alt': 'Tilapia', 'is_primary': True}], 'category': cat2, 'rating': 4.6, 'review_count': 34},
            {'name': 'Bœuf Haché', 'slug': 'boeuf-hache', 'description': 'Bœuf haché de qualité supérieure, 100% viande fraîche', 'price': 15000, 'stock': 40, 'sku': 'KMB-BOE-001', 'images': [{'id': '7', 'url': '/products/boeuf.jpg', 'alt': 'Bœuf Haché', 'is_primary': True}], 'category': cat2, 'rating': 4.8, 'review_count': 78},
            {'name': 'Lait Frais Bio', 'slug': 'lait-frais-bio', 'description': 'Lait de vache bio, pasteurisé. Riche en calcium', 'price': 2000, 'stock': 120, 'sku': 'KMB-LAI-001', 'images': [{'id': '8', 'url': '/products/lait.jpg', 'alt': 'Lait', 'is_primary': True}], 'category': cat3, 'rating': 4.5, 'review_count': 41, 'specifications': {'Volume': '1L', 'Type': 'Bio', 'Origine': 'Locale'}},
            {'name': 'Fromage Local', 'slug': 'fromage-local', 'description': 'Fromage artisanal à pâte molle, affiné 3 mois', 'price': 5000, 'stock': 45, 'sku': 'KMB-FRO-001', 'images': [{'id': '9', 'url': '/products/fromage.jpg', 'alt': 'Fromage', 'is_primary': True}], 'category': cat3, 'rating': 4.9, 'review_count': 62},
            {'name': 'Yaourt Nature', 'slug': 'yaourt-nature', 'description': 'Yaourt nature artisanal, sans sucres ajoutés. Pack de 4', 'price': 3000, 'stock': 90, 'sku': 'KMB-CAF-001', 'images': [{'id': '10', 'url': '/products/yaourt.jpg', 'alt': 'Yaourt', 'is_primary': True}], 'category': cat3, 'rating': 4.4, 'review_count': 35},
            {'name': 'Riz Basmati', 'slug': 'riz-basmati', 'description': 'Riz basmati de qualité supérieure, grains longs. Sac de 5kg', 'price': 8500, 'stock': 100, 'sku': 'KMB-RIZ-001', 'images': [{'id': '11', 'url': '/products/riz.jpg', 'alt': 'Riz Basmati', 'is_primary': True}], 'category': cat4, 'rating': 4.6, 'review_count': 58, 'specifications': {'Poids': '5 kg', 'Origine': 'Importé', 'Type': 'Basmati'}},
            {'name': "Huile d'Olive Extra Vierge", 'slug': 'huile-olive', 'description': "Huile d'olive extra vierge pressée à froid. Bouteille de 1L", 'price': 12000, 'stock': 55, 'sku': 'KMB-HUI-001', 'images': [{'id': '12', 'url': '/products/huile.jpg', 'alt': "Huile d'Olive", 'is_primary': True}], 'category': cat4, 'rating': 4.9, 'review_count': 73},
            {'name': 'Pâtes Italiennes', 'slug': 'pates-italiennes', 'description': 'Pâtes artisanales italiennes, semoule de blé dur. Pack de 500g', 'price': 2500, 'stock': 150, 'sku': 'KMB-PAT-001', 'images': [{'id': '13', 'url': '/products/pates.jpg', 'alt': 'Pâtes', 'is_primary': True}], 'category': cat4, 'rating': 4.7, 'review_count': 46},
            {'name': 'Café Arabica Moulu', 'slug': 'cafe-arabica', 'description': 'Café 100% arabica, torréfaction artisanale. Paquet de 250g', 'price': 6000, 'stock': 70, 'sku': 'KMB-YAO-001', 'images': [{'id': '14', 'url': '/products/cafe.jpg', 'alt': 'Café', 'is_primary': True}], 'category': cat4, 'rating': 4.8, 'review_count': 91},
        ]

        for data in products_data:
            Product.objects.get_or_create(
                sku=data['sku'],
                defaults={
                    'name': data['name'],
                    'slug': data['slug'],
                    'description': data['description'],
                    'price': data['price'],
                    'compare_price': data.get('compare_price'),
                    'stock': data['stock'],
                    'images': data['images'],
                    'category': data['category'],
                    'seller': seller,
                    'rating': data['rating'],
                    'review_count': data['review_count'],
                    'specifications': data.get('specifications')
                }
            )
        self.stdout.write(self.style.SUCCESS(f'✅ {len(products_data)} products created'))

        demo_user, created = User.objects.get_or_create(
            email='demo@komb.com',
            defaults={
                'first_name': 'Jean',
                'last_name': 'Dupont',
                'phone': '+237 690 000 000'
            }
        )
        if created:
            demo_user.set_password('demo123')
            demo_user.save()
            self.stdout.write(self.style.SUCCESS('✅ Demo user created (email: demo@komb.com, password: demo123)'))

            Address.objects.create(
                user=demo_user,
                street='123 Avenue de la Liberté',
                city='Douala',
                state='Littoral',
                postal_code='99999',
                country='Cameroun',
                is_default=True
            )
            self.stdout.write(self.style.SUCCESS('✅ Address created'))

            PaymentMethod.objects.create(
                user=demo_user,
                type='card',
                last_four='4242',
                brand='Visa',
                is_default=True
            )
            self.stdout.write(self.style.SUCCESS('✅ Payment method created'))

        self.stdout.write(self.style.SUCCESS('\n🎉 Database seeded successfully!'))
        self.stdout.write(self.style.SUCCESS('📧 Demo user: demo@komb.com'))
        self.stdout.write(self.style.SUCCESS('🔑 Password: demo123'))
