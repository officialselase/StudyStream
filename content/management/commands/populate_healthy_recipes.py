from django.core.management.base import BaseCommand
from django.utils.text import slugify
from content.models import RecipeCategory, Recipe

class Command(BaseCommand):
    help = 'Populate healthy recipes for cancer patients'

    def handle(self, *args, **options):
        self.stdout.write('Creating recipe categories...')
        
        # Create recipe categories
        categories_data = [
            {
                'name': 'Anti-Inflammatory',
                'description': 'Recipes featuring ingredients that help reduce inflammation in the body',
            },
            {
                'name': 'High Protein',
                'description': 'Protein-rich recipes to support muscle maintenance and recovery',
            },
            {
                'name': 'Immune Boosting',
                'description': 'Nutrient-dense recipes to support immune system function',
            },
            {
                'name': 'Easy Digestion',
                'description': 'Gentle recipes for sensitive stomachs and digestive issues',
            },
            {
                'name': 'Energy Boosting',
                'description': 'Nutritious recipes to help combat fatigue and boost energy',
            },
            {
                'name': 'Hydrating',
                'description': 'Recipes with high water content to support hydration',
            },
        ]
        
        categories = {}
        for cat_data in categories_data:
            category, created = RecipeCategory.objects.get_or_create(
                name=cat_data['name'],
                defaults={
                    'description': cat_data['description'],
                    'slug': slugify(cat_data['name'])
                }
            )
            categories[cat_data['name']] = category
            if created:
                self.stdout.write(f'Created category: {category.name}')

        self.stdout.write('Creating recipes...')
        
        # Sample recipes
        recipes_data = [
            {
                'title': 'Turmeric Ginger Smoothie',
                'category': 'Anti-Inflammatory',
                'meal_type': 'breakfast',
                'difficulty': 'easy',
                'prep_time': 5,
                'cook_time': 0,
                'servings': 2,
                'description': 'A refreshing anti-inflammatory smoothie packed with turmeric and ginger.',
                'ingredients': '''1 cup coconut milk
1 frozen banana
1/2 cup frozen mango chunks
1 tsp fresh turmeric (or 1/2 tsp powder)
1 inch fresh ginger, peeled
1 tbsp honey
1/2 tsp cinnamon
Pinch of black pepper
Ice cubes as needed''',
                'instructions': '''Add all ingredients to a blender.
Blend on high speed until smooth and creamy.
Add ice cubes if you prefer a thicker consistency.
Pour into glasses and serve immediately.
Garnish with a sprinkle of cinnamon if desired.''',
                'calories_per_serving': 180,
                'protein_grams': 3.5,
                'carbs_grams': 35.0,
                'fat_grams': 5.0,
                'fiber_grams': 4.0,
                'cancer_benefits': 'Turmeric contains curcumin, which has powerful anti-inflammatory properties. Ginger helps with nausea and digestion.',
                'dietary_restrictions': 'dairy-free, gluten-free, vegan',
                'is_featured': True,
            },
            {
                'title': 'Quinoa Power Bowl',
                'category': 'High Protein',
                'meal_type': 'lunch',
                'difficulty': 'medium',
                'prep_time': 15,
                'cook_time': 20,
                'servings': 4,
                'description': 'A nutrient-dense bowl with quinoa, vegetables, and protein-rich toppings.',
                'ingredients': '''1 cup quinoa, rinsed
2 cups vegetable broth
1 can black beans, drained and rinsed
2 cups baby spinach
1 avocado, sliced
1 cup cherry tomatoes, halved
1/2 cup pumpkin seeds
1/4 cup hemp hearts
2 tbsp olive oil
2 tbsp lemon juice
1 tsp cumin
Salt and pepper to taste''',
                'instructions': '''Cook quinoa in vegetable broth according to package directions.
Let quinoa cool slightly and fluff with a fork.
In a large bowl, combine cooked quinoa with black beans.
Season with cumin, salt, and pepper.
Divide quinoa mixture among 4 bowls.
Top each bowl with spinach, avocado, tomatoes, pumpkin seeds, and hemp hearts.
Drizzle with olive oil and lemon juice before serving.''',
                'calories_per_serving': 420,
                'protein_grams': 18.0,
                'carbs_grams': 45.0,
                'fat_grams': 20.0,
                'fiber_grams': 12.0,
                'cancer_benefits': 'Quinoa is a complete protein containing all essential amino acids. Black beans provide additional protein and fiber.',
                'dietary_restrictions': 'gluten-free, vegan',
                'is_featured': True,
            },
            {
                'title': 'Immune-Boosting Chicken Soup',
                'category': 'Immune Boosting',
                'meal_type': 'dinner',
                'difficulty': 'medium',
                'prep_time': 20,
                'cook_time': 45,
                'servings': 6,
                'description': 'A nourishing soup packed with immune-supporting ingredients.',
                'ingredients': '''2 lbs bone-in chicken thighs
8 cups water
2 carrots, diced
2 celery stalks, diced
1 onion, diced
4 garlic cloves, minced
1 inch fresh ginger, grated
1 cup shiitake mushrooms, sliced
1/2 cup barley
2 bay leaves
1 tsp thyme
Salt and pepper to taste
Fresh parsley for garnish''',
                'instructions': '''Place chicken thighs in a large pot with water.
Bring to a boil, then reduce heat and simmer for 30 minutes.
Remove chicken, shred meat, and discard bones and skin.
Strain broth and return to pot.
Add vegetables, ginger, mushrooms, barley, and herbs to broth.
Simmer for 20 minutes until vegetables are tender.
Return shredded chicken to pot and season with salt and pepper.
Serve hot, garnished with fresh parsley.''',
                'calories_per_serving': 280,
                'protein_grams': 25.0,
                'carbs_grams': 20.0,
                'fat_grams': 8.0,
                'fiber_grams': 4.0,
                'cancer_benefits': 'Shiitake mushrooms contain beta-glucans that support immune function. Garlic and ginger have antimicrobial properties.',
                'dietary_restrictions': 'dairy-free',
            },
            {
                'title': 'Gentle Banana Rice Pudding',
                'category': 'Easy Digestion',
                'meal_type': 'snack',
                'difficulty': 'easy',
                'prep_time': 5,
                'cook_time': 25,
                'servings': 4,
                'description': 'A soothing, easy-to-digest pudding perfect for sensitive stomachs.',
                'ingredients': '''1 cup cooked white rice
2 cups almond milk
2 ripe bananas, mashed
2 tbsp maple syrup
1 tsp vanilla extract
1/2 tsp cinnamon
Pinch of salt
Optional: chopped almonds for topping''',
                'instructions': '''Combine cooked rice and almond milk in a saucepan.
Cook over medium-low heat, stirring frequently, for 15 minutes.
Add mashed bananas, maple syrup, vanilla, cinnamon, and salt.
Continue cooking for 10 minutes until creamy.
Serve warm or chilled.
Top with chopped almonds if desired.''',
                'calories_per_serving': 160,
                'protein_grams': 3.0,
                'carbs_grams': 35.0,
                'fat_grams': 2.0,
                'fiber_grams': 3.0,
                'cancer_benefits': 'Easy to digest and provides gentle nutrition. Bananas are rich in potassium and vitamin B6.',
                'dietary_restrictions': 'dairy-free, gluten-free, vegan',
            },
            {
                'title': 'Green Energy Smoothie Bowl',
                'category': 'Energy Boosting',
                'meal_type': 'breakfast',
                'difficulty': 'easy',
                'prep_time': 10,
                'cook_time': 0,
                'servings': 2,
                'description': 'A vibrant smoothie bowl packed with energizing nutrients.',
                'ingredients': '''2 cups fresh spinach
1 frozen banana
1/2 avocado
1 cup coconut water
1/2 cup frozen pineapple
1 tbsp chia seeds
1 tbsp almond butter
Toppings: granola, berries, coconut flakes, nuts''',
                'instructions': '''Blend spinach, banana, avocado, coconut water, and pineapple until smooth.
Add chia seeds and almond butter, blend briefly.
Pour into bowls.
Add your favorite toppings.
Serve immediately.''',
                'calories_per_serving': 220,
                'protein_grams': 6.0,
                'carbs_grams': 30.0,
                'fat_grams': 10.0,
                'fiber_grams': 8.0,
                'cancer_benefits': 'Spinach provides iron and folate for energy. Chia seeds offer omega-3 fatty acids and sustained energy.',
                'dietary_restrictions': 'dairy-free, gluten-free, vegan',
                'is_featured': True,
            },
            {
                'title': 'Cucumber Mint Water',
                'category': 'Hydrating',
                'meal_type': 'beverage',
                'difficulty': 'easy',
                'prep_time': 5,
                'cook_time': 0,
                'servings': 4,
                'description': 'A refreshing hydrating drink with cucumber and mint.',
                'ingredients': '''1 large cucumber, sliced
1/4 cup fresh mint leaves
4 cups water
Ice cubes
Lemon slices (optional)''',
                'instructions': '''Slice cucumber and add to a large pitcher.
Add mint leaves and gently muddle.
Pour in water and add ice cubes.
Let infuse for at least 30 minutes.
Serve chilled with lemon slices if desired.''',
                'calories_per_serving': 5,
                'protein_grams': 0.2,
                'carbs_grams': 1.0,
                'fat_grams': 0.0,
                'fiber_grams': 0.5,
                'cancer_benefits': 'Helps maintain hydration, which is crucial during treatment. Cucumber provides electrolytes.',
                'dietary_restrictions': 'dairy-free, gluten-free, vegan, low-calorie',
            },
            {
                'title': 'Baked Salmon with Herbs',
                'category': 'High Protein',
                'meal_type': 'dinner',
                'difficulty': 'medium',
                'prep_time': 10,
                'cook_time': 20,
                'servings': 4,
                'description': 'Omega-3 rich salmon baked with fresh herbs and lemon.',
                'ingredients': '''4 salmon fillets (6 oz each)
2 tbsp olive oil
2 tbsp fresh dill, chopped
2 tbsp fresh parsley, chopped
2 lemons, sliced
4 garlic cloves, minced
Salt and pepper to taste
1 lb asparagus, trimmed''',
                'instructions': '''Preheat oven to 400°F (200°C).
Place salmon fillets on a baking sheet.
Drizzle with olive oil and season with salt and pepper.
Top with minced garlic, dill, and parsley.
Arrange lemon slices on top.
Add asparagus to the same baking sheet.
Bake for 15-20 minutes until salmon flakes easily.
Serve immediately.''',
                'calories_per_serving': 350,
                'protein_grams': 35.0,
                'carbs_grams': 8.0,
                'fat_grams': 20.0,
                'fiber_grams': 4.0,
                'cancer_benefits': 'Salmon provides high-quality protein and omega-3 fatty acids that support healing and reduce inflammation.',
                'dietary_restrictions': 'dairy-free, gluten-free',
                'is_featured': True,
            },
            {
                'title': 'Ginger Lemon Tea',
                'category': 'Easy Digestion',
                'meal_type': 'beverage',
                'difficulty': 'easy',
                'prep_time': 5,
                'cook_time': 10,
                'servings': 2,
                'description': 'A soothing tea to help with nausea and digestion.',
                'ingredients': '''2 inches fresh ginger, sliced
2 cups water
2 tbsp fresh lemon juice
1 tbsp honey
Lemon slices for garnish''',
                'instructions': '''Bring water and ginger slices to a boil.
Reduce heat and simmer for 8-10 minutes.
Strain out ginger pieces.
Add lemon juice and honey.
Stir well and serve hot.
Garnish with lemon slices.''',
                'calories_per_serving': 25,
                'protein_grams': 0.1,
                'carbs_grams': 7.0,
                'fat_grams': 0.0,
                'fiber_grams': 0.0,
                'cancer_benefits': 'Ginger helps reduce nausea and supports digestion. Lemon provides vitamin C.',
                'dietary_restrictions': 'dairy-free, gluten-free, vegan',
            },
        ]
        
        for recipe_data in recipes_data:
            category = categories[recipe_data.pop('category')]
            
            recipe, created = Recipe.objects.get_or_create(
                title=recipe_data['title'],
                defaults={
                    **recipe_data,
                    'category': category,
                    'slug': slugify(recipe_data['title'])
                }
            )
            
            if created:
                self.stdout.write(f'Created recipe: {recipe.title}')
        
        self.stdout.write(
            self.style.SUCCESS(
                f'Successfully populated {Recipe.objects.count()} recipes '
                f'in {RecipeCategory.objects.count()} categories'
            )
        )